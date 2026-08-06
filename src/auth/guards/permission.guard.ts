import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSION_KEY } from '../decorators/require-permission.decorator';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermission = this.reflector.getAllAndOverride<string>(PERMISSION_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredPermission) return true;

    const request = context.switchToHttp().getRequest();
    const { user } = request;
    if (!user) return false;

    const branchId = request.params?.branchId;
    const departmentId = request.params?.departmentId;

    const hasPermission = (user.assignments ?? []).some((assignment) => {
      if (!assignment.permissions.includes(requiredPermission)) return false;
      if (assignment.isGlobal) return true;
      if (branchId && assignment.branchId !== branchId) return false;
      if (assignment.departmentId && departmentId && assignment.departmentId !== departmentId) {
        return false;
      }
      return true;
    });

    if (!hasPermission) {
      throw new ForbiddenException(`Missing required permission: ${requiredPermission}`);
    }
    return true;
  }
}