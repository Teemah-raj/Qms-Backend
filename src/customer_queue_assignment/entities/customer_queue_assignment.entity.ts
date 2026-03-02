import { Customer } from 'src/customer/entities/customer.entity';
import { Queue } from 'src/queue/entities/queue.entity';
import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('customer_queues')
export class CustomerQueueAssignment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Customer, (customer) => customer.customerQueueAssignments)
  customer: Customer;

  @Column({ nullable: false })
  customerId: string;

  @ManyToOne(() => Queue, (queue) => queue.customerQueueAssignments)
  queue: Queue;

  @Column({ nullable: false })
  queueId: string;
}
