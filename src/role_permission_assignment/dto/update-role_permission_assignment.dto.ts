import { PartialType } from '@nestjs/swagger';
import { CreateRolePermissionAssignmentDto } from './create-role_permission_assignment.dto';

export class UpdateRolePermissionAssignmentDto extends PartialType(CreateRolePermissionAssignmentDto) {}
