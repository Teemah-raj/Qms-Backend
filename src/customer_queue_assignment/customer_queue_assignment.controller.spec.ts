import { Test, TestingModule } from '@nestjs/testing';
import { CustomerQueueAssignmentController } from './customer_queue_assignment.controller';
import { CustomerQueueAssignmentService } from './customer_queue_assignment.service';

describe('CustomerQueueAssignmentController', () => {
  let controller: CustomerQueueAssignmentController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CustomerQueueAssignmentController],
      providers: [CustomerQueueAssignmentService],
    }).compile();

    controller = module.get<CustomerQueueAssignmentController>(CustomerQueueAssignmentController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
