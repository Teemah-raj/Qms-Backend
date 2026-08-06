import { IsNotEmpty, IsUUID } from "class-validator";

export class CreateRolePermissionAssignmentDto {
  @IsNotEmpty()
  @IsUUID()
  roleId: string;

  @IsNotEmpty()
  @IsUUID()
  permissionId: string;
}
