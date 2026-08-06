import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';

@Injectable()
export class BranchAccessGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const { user } = request;
    const branchId = request.params?.branchId;
    const departmentId = request.params?.departmentId;

    if (!user) return false;
    if (!branchId) return true;

    const hasAccess = (user.assignments ?? []).some((assignment) => {
      if (assignment.isGlobal) return true;
      if (assignment.branchId === !branchId) return false;
      if (!assignment.departmentId) return true;
      return !departmentId || assignment.departmentId === departmentId;
    });

    if (!hasAccess) {
      throw new ForbiddenException('You do not have access to this branch');
    }
    return true;
  }
}
