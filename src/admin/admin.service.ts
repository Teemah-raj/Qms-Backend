import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateAdminDto } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from './entities/admin.entity';
import { OrganisationService } from 'src/organisation/organisation.service';
import * as bcrypt from 'bcrypt';
import { AdminBranchAssignment } from 'src/admin_branch_assignment/entities/admin_branch_assignment.entity';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Admin)
    private readonly adminRepository: Repository<Admin>,
    @InjectRepository(AdminBranchAssignment)
    private readonly adminBranchRepository: Repository<AdminBranchAssignment>,
    private readonly organisationService: OrganisationService,
  ) {}

  async findByIdOrFail(id: string): Promise<Admin> {
    const admin = await this.adminRepository.findOne({
      where: { id },
    });

    if (!admin) {
      throw new NotFoundException('Admin could not be found');
    }

    return admin;
  }

  async findByEmailWithPassword(email: string): Promise<Admin>{
    const admin = await this.adminRepository.findOne({
      where: {email},
      select: {passwordHash: true, id: true, email:true, organisationId: true, name: true}
    });
    if (!admin) {
      throw new NotFoundException('Admin could not be found');
    }
    return admin;
  }

  async create(createAdminDto: CreateAdminDto) {
    const organisation = await this.organisationService.findByIdOrFail(
      createAdminDto.organisationId,
    );

    const newAdmin: Admin = new Admin();
    newAdmin.name = createAdminDto.name;
    newAdmin.email = createAdminDto.email;
    newAdmin.phoneNumber = createAdminDto.phoneNumber;
    newAdmin.organisationId = organisation.id;
    newAdmin.passwordHash = await bcrypt.hash(createAdminDto.password, 10);

    try {
      const savedAdmin = await this.adminRepository.save(newAdmin);
      const { passwordHash, ...adminWithoutPassword } = savedAdmin;
      return adminWithoutPassword;
    } catch (error: any) {
      if (error.code === '23505') {
        throw new ConflictException('An admin with this email already exists');
      }
      throw error;
    }
  }

  async findAll() {
    return await this.adminRepository.find();
  }

  async findOne(id: string) {
    return await this.adminRepository.findOne({ where: { id: id } });
  }

  async update(id: string, updateAdminDto: UpdateAdminDto) {
    const foundAdmin: Admin = await this.adminRepository.findOneOrFail({
      where: { id: id },
    });

    Object.assign(foundAdmin, updateAdminDto);

    if (updateAdminDto.organisationId) {
      foundAdmin.organisation = await this.organisationService.findByIdOrFail(
        updateAdminDto.organisationId,
      );
    }

    return this.adminRepository.save(foundAdmin);
}

 async remove(id: string) {
    const admin = await this.findByIdOrFail(id);

    const globalAssignment = await this.adminBranchRepository
      .createQueryBuilder('assignment')
      .innerJoin('assignment.role', 'role')
      .where('assignment.adminId = :adminId', { adminId: admin.id })
      .andWhere('role.isGlobal = :isGlobal', { isGlobal: true })
      .getOne();

    if (globalAssignment) {
      const globalCount = await this.adminBranchRepository
        .createQueryBuilder('assignment')
        .innerJoin('assignment.role', 'role')
        .innerJoin('assignment.admin', 'a')
        .where('role.isGlobal = :isGlobal', { isGlobal: true })
        .andWhere('a.organisationId = :organisationId', { organisationId: admin.organisationId })
        .getCount();

      if (globalCount <= 1) {
        throw new ForbiddenException(
          'Cannot delete this admin — they are the last super admin for this organisation',
        );
      }
    }

    return this.adminRepository.remove(admin);
  }
}
