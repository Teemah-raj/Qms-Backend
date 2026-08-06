export interface AssignmentPermissions {
  branchId: string | null;
  departmentId: string | null;
  isGlobal: boolean;
  permissions: string[];
}

export interface JwtPayload {
  sub: string;
  email: string;
  organisationId: string;
  // branchId: string;
  assignments: AssignmentPermissions[];
}

export type AuthenticatedUser = JwtPayload;