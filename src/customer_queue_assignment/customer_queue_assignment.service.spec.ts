import { Test, TestingModule } from '@nestjs/testing';
import { CustomerQueueAssignmentService } from './customer_queue_assignment.service';

describe('CustomerQueueAssignmentService', () => {
  let service: CustomerQueueAssignmentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CustomerQueueAssignmentService],
    }).compile();

    service = module.get<CustomerQueueAssignmentService>(CustomerQueueAssignmentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
