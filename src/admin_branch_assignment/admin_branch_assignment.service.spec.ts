import { Test, TestingModule } from '@nestjs/testing';
import { AdminBranchAssignmentService } from './admin_branch_assignment.service';

describe('AdminBranchAssignmentService', () => {
  let service: AdminBranchAssignmentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AdminBranchAssignmentService],
    }).compile();

    service = module.get<AdminBranchAssignmentService>(AdminBranchAssignmentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
