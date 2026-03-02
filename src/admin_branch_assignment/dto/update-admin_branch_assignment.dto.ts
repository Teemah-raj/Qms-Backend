import { PartialType } from '@nestjs/mapped-types';
import { CreateAdminBranchAssignmentDto } from './create-admin_branch_assignment.dto';

export class UpdateAdminBranchAssignmentDto extends PartialType(CreateAdminBranchAssignmentDto) {}
