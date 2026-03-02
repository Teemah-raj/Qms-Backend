import { Module } from '@nestjs/common';
import { CustomerQueueAssignmentService } from './customer_queue_assignment.service';
import { CustomerQueueAssignmentController } from './customer_queue_assignment.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customer } from 'src/customer/entities/customer.entity';
import { Queue } from 'src/queue/entities/queue.entity';
import { CustomerQueueAssignment } from './entities/customer_queue_assignment.entity';
import { CustomerModule } from 'src/customer/customer.module';
import { QueueModule } from 'src/queue/queue.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([CustomerQueueAssignment, Customer, Queue]),
    CustomerModule,
    QueueModule,
  ],
  controllers: [CustomerQueueAssignmentController],
  providers: [CustomerQueueAssignmentService],
  exports: [CustomerQueueAssignmentService],
})
export class CustomerQueueAssignmentModule {}
