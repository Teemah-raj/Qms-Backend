import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RolePermissionAssignmentService } from './role_permission_assignment.service';
import { CreateRolePermissionAssignmentDto } from './dto/create-role_permission_assignment.dto';
import { UpdateRolePermissionAssignmentDto } from './dto/update-role_permission_assignment.dto';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth()
@Controller('role-permission-assignment')
export class RolePermissionAssignmentController {
  constructor(private readonly rolePermissionAssignmentService: RolePermissionAssignmentService) {}

  @Post()
  create(@Body() createRolePermissionAssignmentDto: CreateRolePermissionAssignmentDto) {
    return this.rolePermissionAssignmentService.create(createRolePermissionAssignmentDto);
  }

  @Get()
  findAll() {
    return this.rolePermissionAssignmentService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rolePermissionAssignmentService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRolePermissionAssignmentDto: UpdateRolePermissionAssignmentDto) {
    return this.rolePermissionAssignmentService.update(id, updateRolePermissionAssignmentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rolePermissionAssignmentService.remove(id);
  }
}
