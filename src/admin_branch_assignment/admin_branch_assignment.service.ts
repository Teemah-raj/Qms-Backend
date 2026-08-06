import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateAdminBranchAssignmentDto } from './dto/create-admin_branch_assignment.dto';
import { UpdateAdminBranchAssignmentDto } from './dto/update-admin_branch_assignment.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AdminBranchAssignment } from './entities/admin_branch_assignment.entity';
import { BranchService } from 'src/branch/branch.service';
import { AdminService } from 'src/admin/admin.service';
import { DepartmentService } from 'src/department/department.service';
import { RoleService } from 'src/role/role.service';

@Injectable()
export class AdminBranchAssignmentService {
  constructor(
    @InjectRepository(AdminBranchAssignment)
    private readonly adminBranchRepository: Repository<AdminBranchAssignment>,
    private readonly adminService: AdminService,
    private readonly branchService: BranchService,
    private readonly departmentService: DepartmentService,
    private readonly roleService: RoleService,
  ) {}

  private async countGlobalAssignmentsForOrganisation(organisationId: string): Promise<number> {
    return this.adminBranchRepository
      .createQueryBuilder('assignment')
      .innerJoin('assignment.role', 'role')
      .innerJoin('assignment.admin', 'admin')
      .where('role.isGlobal = :isGlobal', { isGlobal: true })
      .andWhere('admin.organisationId = :organisationId', { organisationId })
      .getCount();
  }

  async create(createAdminBranchAssignmentDto: CreateAdminBranchAssignmentDto) {
    const admin = await this.adminService.findByIdOrFail(
      createAdminBranchAssignmentDto.adminId,
    );

    const role = await this.roleService.findByIdOrFail(
      createAdminBranchAssignmentDto.roleId,
    );

    const newAdminBranchAssignment: AdminBranchAssignment =
      new AdminBranchAssignment();
    newAdminBranchAssignment.adminId = admin.id;
    newAdminBranchAssignment.roleId = role.id;

    if (createAdminBranchAssignmentDto.branchId) {
      const branch = await this.branchService.findByIdOrFail(createAdminBranchAssignmentDto.branchId);
      newAdminBranchAssignment.branchId = branch.id;
    }

    if (createAdminBranchAssignmentDto.departmentId) {
      const department = await this.departmentService.findByIdOrFail(createAdminBranchAssignmentDto.departmentId);
      newAdminBranchAssignment.departmentId = department.id;
    }

    const savedAdminBranchAssignment = await this.adminBranchRepository.save(
      newAdminBranchAssignment,
    );

    return savedAdminBranchAssignment;
  }

  async findAll() {
    return await this.adminBranchRepository.find();
  }

  async findOne(id: string) {
    const assignment = await this.adminBranchRepository.findOne({
      where: { id },
      relations: ['role', 'admin'],
    });
    if (!assignment) {
      throw new NotFoundException(`AdminBranchAssignment ${id} not found`);
    }
    return assignment;
  }

  async update(id: string, dto: UpdateAdminBranchAssignmentDto) {
    const assignment = await this.findOne(id);

    if (dto.roleId && dto.roleId !== assignment.roleId) {
      const newRole = await this.roleService.findByIdOrFail(dto.roleId);

      if (assignment.role.isGlobal && !newRole.isGlobal) {
        const globalCount = await this.countGlobalAssignmentsForOrganisation(
          assignment.admin.organisationId,
        );
        if (globalCount <= 1) {
          throw new ForbiddenException(
            'Cannot change this admin\'s role — they are the last super admin for this organisation',
          );
        }
      }

      assignment.roleId = newRole.id;
    }

    if (dto.branchId) {
      const branch = await this.branchService.findByIdOrFail(dto.branchId);
      assignment.branchId = branch.id;
    }

    if (dto.departmentId) {
      const department = await this.departmentService.findByIdOrFail(dto.departmentId);
      assignment.departmentId = department.id;
    }

    if (dto.adminId && dto.adminId !== assignment.adminId) {
      const newAdmin = await this.adminService.findByIdOrFail(dto.adminId);
      assignment.adminId = newAdmin.id;
    }

    return this.adminBranchRepository.save(assignment);
  }

  async remove(id: string) {
    const assignment = await this.findOne(id);

    if (assignment.role.isGlobal) {
      const globalCount = await this.countGlobalAssignmentsForOrganisation(
        assignment.admin.organisationId,
      );
      if (globalCount <= 1) {
        throw new ForbiddenException(
          'Cannot remove the last super admin for this organisation',
        );
      }
    }

    return this.adminBranchRepository.remove(assignment);
  }
}