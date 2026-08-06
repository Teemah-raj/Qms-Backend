import { AdminBranchAssignment } from 'src/admin_branch_assignment/entities/admin_branch_assignment.entity';
import { Branch } from 'src/branch/entities/branch.entity';
import { Queue } from 'src/queue/entities/queue.entity';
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

@Entity('department')
export class Department {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  phoneNumber: string;

  @ManyToOne(() => Branch, (branch) => branch.departments)
  @JoinColumn({ name: 'branchId' })
  branch: Branch;

  @Column()
  branchId: string;

  @OneToMany(() => Queue, (queue) => queue.department)
  queues: Queue[];

  @OneToMany(() => AdminBranchAssignment, (assignment) => assignment.department)
  adminBranchAssignments: AdminBranchAssignment[];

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
