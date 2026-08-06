import { Test, TestingModule } from '@nestjs/testing';
import { RolePermissionAssignmentService } from './role_permission_assignment.service';

describe('RolePermissionAssignmentService', () => {
  let service: RolePermissionAssignmentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RolePermissionAssignmentService],
    }).compile();

    service = module.get<RolePermissionAssignmentService>(RolePermissionAssignmentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
