import { Module } from '@nestjs/common';
import { PermissionService } from './permission.service';
import { PermissionController } from './permission.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Permission } from './entities/permission.entity';
import { RolePermissionAssignment } from 'src/role_permission_assignment/entities/role_permission_assignment.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Permission, RolePermissionAssignment])
  ],
  controllers: [PermissionController],
  providers: [PermissionService],
  exports: [PermissionService],
})
export class PermissionModule {}
