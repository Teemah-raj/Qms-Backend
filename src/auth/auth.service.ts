import {
  ConflictException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Admin } from '../admin/entities/admin.entity';
import { AdminBranchAssignment } from '../admin_branch_assignment/entities/admin_branch_assignment.entity';
import { LoginDto } from './dto/login.dto';
import {
  AssignmentPermissions,
  JwtPayload,
} from './interfaces/jwt-payload.interface';
import { RegisterDto } from './dto/register.dto';
import { Organisation } from 'src/organisation/entities/organisation.entity';
import { Role } from 'src/role/entities/role.entity';
import { randomBytes } from 'crypto';
import { Branch } from 'src/branch/entities/branch.entity';
import { AdminService } from 'src/admin/admin.service';

@Injectable()
export class AuthService {
  USER_EXISTS = '23505';

  constructor(
    @InjectRepository(Admin)
    private readonly adminRepo: Repository<Admin>,
    @InjectRepository(AdminBranchAssignment)
    private readonly assignmentRepo: Repository<AdminBranchAssignment>,
    private readonly jwtService: JwtService,
    private readonly dataSource: DataSource,
    @Inject(forwardRef(() => AdminService))
    private readonly adminService: AdminService,
  ) {}

  async register(dto: RegisterDto) {
    await this.dataSource.transaction(async (manager) => {
      const organisation = manager.create(Organisation, {
        name: dto.organisationName,
        email: dto.organisationEmail,
        phoneNumber: dto.organisationPhoneNumber,
      });
      try {
        await manager.save(organisation);
      } catch (error: any) {
        if (error.code === '23505') {
          throw new ConflictException(
            'An organisation with this email already exists',
          );
        }
        throw error;
      }

      const passwordHash = await bcrypt.hash(dto.password, 10);
      const admin = manager.create(Admin, {
        name: dto.adminName,
        email: dto.adminEmail,
        phoneNumber: dto.adminPhoneNumber,
        organisationId: organisation.id,
        passwordHash,
      });
      try {
        await manager.save(admin);
      } catch (error: any) {
        if (error.code === this.USER_EXISTS) {
          throw new ConflictException('An admin with this email already exists');
        }
        throw error;
      }

      const superAdminRole = await manager.findOne(Role, { where: { name: 'SUPER_ADMIN' } });
      if (!superAdminRole) {
        throw new NotFoundException("Role 'SUPER_ADMIN' not found");
      }

      const assignment = manager.create(AdminBranchAssignment, {
        adminId: admin.id,
        roleId: superAdminRole.id,
      });
      await manager.save(assignment);

      const headQuarters = manager.create(Branch, {
        name: 'Head Quarters',
        street: dto.organisationName, 
        city: '',
        state: '',
        postalCode: '',
        country: '',
        organisationId: organisation.id,
        qrSlug: randomBytes(6).toString('hex'),
      });
      await manager.save(headQuarters);
    });

    return this.login({ email: dto.adminEmail, password: dto.password });
  }

  async login(dto: LoginDto) {
    const admin = await this.adminService.findByEmailWithPassword(dto.email)

    if (!admin) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const passwordMatches = await bcrypt.compare(
      dto.password,
      admin.passwordHash,
    );
    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const assignments = await this.assignmentRepo.find({
      where: { adminId: admin.id },
      relations: [
        'role',
        'role.rolePermissionAssignments',
        'role.rolePermissionAssignments.permission',
      ],
    });

    const assignmentPermissions: AssignmentPermissions[] = assignments.map(
      (assignment) => ({
        branchId: assignment.branchId ?? null,
        departmentId: assignment.departmentId ?? null,
        isGlobal: assignment.role.isGlobal,
        permissions: assignment.role.rolePermissionAssignments.map(
          (rolePermission) => rolePermission.permission.key,
        ),
      }),
    );

    const payload: JwtPayload = {
      sub: admin.id,
      email: admin.email,
      organisationId: admin.organisationId,
      assignments: assignmentPermissions,
    };

    return {
      accessToken: this.jwtService.sign(payload),
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        organisationId: admin.organisationId,
        assignments: assignmentPermissions,
      },
    };
  }
}
