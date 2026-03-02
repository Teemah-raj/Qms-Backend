import { CustomerQueueAssignment } from 'src/customer_queue_assignment/entities/customer_queue_assignment.entity';
import { Department } from 'src/department/entities/department.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('queue')
export class Queue {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  queueNumber: number;

  @Column()
  queueDate: Date;

  @ManyToOne(() => Department, (department) => department.queues)
  @JoinColumn({ name: 'departmentId' })
  department: Department;

  @Column()
  departmentId: string;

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
