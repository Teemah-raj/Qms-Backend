import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AdminBranchAssignmentService } from './admin_branch_assignment.service';
import { CreateAdminBranchAssignmentDto } from './dto/create-admin_branch_assignment.dto';
import { UpdateAdminBranchAssignmentDto } from './dto/update-admin_branch_assignment.dto';
import { RequirePermission } from 'src/auth/decorators/require-permission.decorator';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth()
@Controller('admin-branch-assignment')
export class AdminBranchAssignmentController {
  constructor(private readonly adminBranchAssignmentService: AdminBranchAssignmentService) {}

  @RequirePermission('admins:assign')
  @Post()
  create(@Body() createAdminBranchAssignmentDto: CreateAdminBranchAssignmentDto) {
    return this.adminBranchAssignmentService.create(createAdminBranchAssignmentDto);
  }

  @Get()
  findAll() {
    return this.adminBranchAssignmentService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.adminBranchAssignmentService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAdminBranchAssignmentDto: UpdateAdminBranchAssignmentDto) {
    return this.adminBranchAssignmentService.update(id, updateAdminBranchAssignmentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.adminBranchAssignmentService.remove(id);
  }
}
