import { Test, TestingModule } from '@nestjs/testing';
import { RolePermissionAssignmentController } from './role_permission_assignment.controller';
import { RolePermissionAssignmentService } from './role_permission_assignment.service';

describe('RolePermissionAssignmentController', () => {
  let controller: RolePermissionAssignmentController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RolePermissionAssignmentController],
      providers: [RolePermissionAssignmentService],
    }).compile();

    controller = module.get<RolePermissionAssignmentController>(RolePermissionAssignmentController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
