import { Module } from '@nestjs/common';
import { AdminBranchAssignmentService } from './admin_branch_assignment.service';
import { AdminBranchAssignmentController } from './admin_branch_assignment.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminBranchAssignment } from './entities/admin_branch_assignment.entity';
import { Branch } from 'src/branch/entities/branch.entity';
import { Admin } from 'src/admin/entities/admin.entity';
import { AdminModule } from 'src/admin/admin.module';
import { BranchModule } from 'src/branch/branch.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([AdminBranchAssignment, Admin, Branch]),
    AdminModule,
    BranchModule,
  ],
  controllers: [AdminBranchAssignmentController],
  providers: [AdminBranchAssignmentService],
  exports: [AdminBranchAssignmentService],
})
export class AdminBranchAssignmentModule {}
