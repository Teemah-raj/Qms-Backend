import { IsNotEmpty, IsUUID, IsOptional } from 'class-validator';

export class CreateAdminBranchAssignmentDto {
  @IsNotEmpty()
  @IsUUID()
  adminId: string;

  @IsOptional()
  @IsUUID()
  branchId?: string;

  @IsOptional()
  @IsUUID()
  departmentId?: string;

  @IsNotEmpty()
  @IsUUID()
  roleId: string;
}
