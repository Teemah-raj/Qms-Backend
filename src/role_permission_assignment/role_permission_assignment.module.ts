import { Module } from '@nestjs/common';
import { RolePermissionAssignmentService } from './role_permission_assignment.service';
import { RolePermissionAssignmentController } from './role_permission_assignment.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RolePermissionAssignment } from './entities/role_permission_assignment.entity';
import { Role } from 'src/role/entities/role.entity';
import { Permission } from 'src/permission/entities/permission.entity';
import { RoleModule } from 'src/role/role.module';
import { PermissionModule } from 'src/permission/permission.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([RolePermissionAssignment, Role, Permission]),
    RoleModule,
    PermissionModule,
  ],
  controllers: [RolePermissionAssignmentController],
  providers: [RolePermissionAssignmentService],
  exports: [RolePermissionAssignmentService],
})
export class RolePermissionAssignmentModule {}
