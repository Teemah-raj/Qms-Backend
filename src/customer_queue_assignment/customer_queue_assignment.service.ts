import { Injectable } from '@nestjs/common';
import { CreateCustomerQueueAssignmentDto } from './dto/create-customer_queue_assignment.dto';
import { UpdateCustomerQueueAssignmentDto } from './dto/update-customer_queue_assignment.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { CustomerQueueAssignment } from './entities/customer_queue_assignment.entity';
import { Repository } from 'typeorm';
import { CustomerService } from 'src/customer/customer.service';
import { QueueService } from 'src/queue/queue.service';

@Injectable()
export class CustomerQueueAssignmentService {
  constructor(
    @InjectRepository(CustomerQueueAssignment)
    private readonly customerQueueRepository: Repository<CustomerQueueAssignment>,
    private readonly customerService: CustomerService,
    private readonly queueService: QueueService,
  ) {}

  async create(
    createCustomerQueueAssignmentDto: CreateCustomerQueueAssignmentDto,
  ) {
    const customer = await this.customerService.findByIdOrFail(
      createCustomerQueueAssignmentDto.customerId,
    );

    const queue = await this.queueService.findByIdOrFail(
      createCustomerQueueAssignmentDto.queueId,
    );

    const newCustomerQueueAssignment: CustomerQueueAssignment =
      new CustomerQueueAssignment();
    newCustomerQueueAssignment.customer = customer;
    newCustomerQueueAssignment.queue = queue;

    const savedAdminBranchAssignment = await this.customerQueueRepository.save(
      newCustomerQueueAssignment,
    );

    return savedAdminBranchAssignment;
  }

  async findAll() {
    return await this.customerQueueRepository.find();
  }

  async findOne(id: string) {
    return await this.customerQueueRepository.findOne({ where: { id: id } });
  }

  async update(
    id: string,
    updateCustomerQueueAssignmentDto: UpdateCustomerQueueAssignmentDto,
  ) {
    const foundCustomerQueueAssignment: CustomerQueueAssignment =
      await this.customerQueueRepository.findOneOrFail({ where: { id: id } });

    if (updateCustomerQueueAssignmentDto.customerId) {
      foundCustomerQueueAssignment.customer =
        await this.customerService.findByIdOrFail(
          updateCustomerQueueAssignmentDto.customerId,
        );
    }

    if (updateCustomerQueueAssignmentDto.queueId) {
      foundCustomerQueueAssignment.queue =
        await this.queueService.findByIdOrFail(
          updateCustomerQueueAssignmentDto.queueId,
        );
    }

    const savedAdminBranchAssignment = await this.customerQueueRepository.save(
      foundCustomerQueueAssignment,
    );

    return savedAdminBranchAssignment;
  }

  remove(id: string) {
    return this.customerQueueRepository.delete(id);
  }
}
