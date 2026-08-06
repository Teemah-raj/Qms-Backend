import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRolePermissionAssignmentDto } from './dto/create-role_permission_assignment.dto';
import { UpdateRolePermissionAssignmentDto } from './dto/update-role_permission_assignment.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { RolePermissionAssignment } from './entities/role_permission_assignment.entity';
import { Repository } from 'typeorm';
import { RoleService } from 'src/role/role.service';
import { PermissionService } from 'src/permission/permission.service';

@Injectable()
export class RolePermissionAssignmentService {
  constructor(
    @InjectRepository(RolePermissionAssignment)
    private readonly rolePermissionRepo: Repository<RolePermissionAssignment>,
    private readonly roleService: RoleService,
    private readonly permissionService: PermissionService,
  ) {}

  async create(
    createRolePermissionAssignmentDto: CreateRolePermissionAssignmentDto,
  ) {
    await this.roleService.findOne(createRolePermissionAssignmentDto.roleId);
    await this.permissionService.findOne(
      createRolePermissionAssignmentDto.permissionId,
    );

    const rolePermission = this.rolePermissionRepo.create(
      createRolePermissionAssignmentDto,
    );
    return this.rolePermissionRepo.save(rolePermission);
  }

  findAll() {
    return this.rolePermissionRepo.find({ relations: ['role', 'permission'] });
  }

  async findOne(id: string) {
    const rolePermission = await this.rolePermissionRepo.findOne({
      where: { id },
      relations: ['role', 'permission'],
    });
    if (!rolePermission) {
      throw new NotFoundException(`RolePermission ${id} not found`);
    }
    return rolePermission;
  }

  async update(
    id: string,
    updateRolePermissionAssignmentDto: UpdateRolePermissionAssignmentDto,
  ) {
    const rolePermission = await this.findOne(id);
    Object.assign(rolePermission, updateRolePermissionAssignmentDto);
    return this.rolePermissionRepo.save(rolePermission);
  }

  async remove(id: string) {
    const rolePermission = await this.findOne(id);
    return this.rolePermissionRepo.remove(rolePermission);
  }
}
