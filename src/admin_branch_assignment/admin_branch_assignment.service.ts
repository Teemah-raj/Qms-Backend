import { Injectable } from '@nestjs/common';
import { CreateAdminBranchAssignmentDto } from './dto/create-admin_branch_assignment.dto';
import { UpdateAdminBranchAssignmentDto } from './dto/update-admin_branch_assignment.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AdminBranchAssignment } from './entities/admin_branch_assignment.entity';
import { BranchService } from 'src/branch/branch.service';
import { AdminService } from 'src/admin/admin.service';

@Injectable()
export class AdminBranchAssignmentService {
  constructor(
    @InjectRepository(AdminBranchAssignment)
    private readonly adminBranchRepository: Repository<AdminBranchAssignment>,
    private readonly adminService: AdminService,
    private readonly branchService: BranchService,
  ) {}

  async create(createAdminBranchAssignmentDto: CreateAdminBranchAssignmentDto) {
    const branch = await this.branchService.findByIdOrFail(
      createAdminBranchAssignmentDto.branchId,
    );

    const admin = await this.adminService.findByIdOrFail(
      createAdminBranchAssignmentDto.adminId,
    );

    const newAdminBranchAssignment: AdminBranchAssignment =
      new AdminBranchAssignment();
    newAdminBranchAssignment.adminId = admin.id;
    newAdminBranchAssignment.branchId = branch.id;

    const savedAdminBranchAssignment = await this.adminBranchRepository.save(
      newAdminBranchAssignment,
    );

    return savedAdminBranchAssignment;
  }

  async findAll() {
    return await this.adminBranchRepository.find();
  }

  async findOne(id: string) {
    return await this.adminBranchRepository.findOne({ where: { id: id } });
  }

  async update(
    id: string,
    updateAdminBranchAssignmentDto: UpdateAdminBranchAssignmentDto,
  ) {
    const foundAdminBranchAssignment: AdminBranchAssignment =
      await this.adminBranchRepository.findOneOrFail({ where: { id: id } });

    if (updateAdminBranchAssignmentDto.branchId) {
      foundAdminBranchAssignment.branch =
        await this.branchService.findByIdOrFail(
          updateAdminBranchAssignmentDto.branchId,
        );
    }

    if (updateAdminBranchAssignmentDto.adminId) {
      foundAdminBranchAssignment.branch =
        await this.branchService.findByIdOrFail(
          updateAdminBranchAssignmentDto.adminId,
        );
    }

    const savedAdminBranchAssignment = await this.adminBranchRepository.save(
      foundAdminBranchAssignment,
    );

    return savedAdminBranchAssignment;
  }

  remove(id: string) {
    return this.adminBranchRepository.delete(id);
  }
}
