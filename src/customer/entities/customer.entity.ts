import { CustomerQueueAssignment } from 'src/customer_queue_assignment/entities/customer_queue_assignment.entity';
import { Queue } from 'src/queue/entities/queue.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('customer')
export class Customer {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({nullable: true})
  email: string;

  @Column()
  phoneNumber: string;

  @OneToMany(
    () => CustomerQueueAssignment,
    (customerQueueAssignment) => customerQueueAssignment.customer,
  )
  customerQueueAssignments: CustomerQueueAssignment[];

  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP(6)',
  })
  createdAt: Date;

  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP(6)',
    onUpdate: 'CURRENT_TIMESTAMP(6)',
  })
  updatedAt: Date;
}
