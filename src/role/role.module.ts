import { Module } from '@nestjs/common';
import { RoleService } from './role.service';
import { RoleController } from './role.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Role } from './entities/role.entity';
import { RolePermissionAssignment } from 'src/role_permission_assignment/entities/role_permission_assignment.entity';

@Module({
  imports:[
    TypeOrmModule.forFeature([Role, RolePermissionAssignment])
  ],
  controllers: [RoleController],
  providers: [RoleService],
  exports: [RoleService],
})
export class RoleModule {}
