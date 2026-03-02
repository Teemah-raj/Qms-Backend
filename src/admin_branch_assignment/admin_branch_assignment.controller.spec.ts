import { Test, TestingModule } from '@nestjs/testing';
import { AdminBranchAssignmentController } from './admin_branch_assignment.controller';
import { AdminBranchAssignmentService } from './admin_branch_assignment.service';

describe('AdminBranchAssignmentController', () => {
  let controller: AdminBranchAssignmentController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AdminBranchAssignmentController],
      providers: [AdminBranchAssignmentService],
    }).compile();

    controller = module.get<AdminBranchAssignmentController>(AdminBranchAssignmentController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
