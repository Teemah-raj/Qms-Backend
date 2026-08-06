import { AdminBranchAssignment } from 'src/admin_branch_assignment/entities/admin_branch_assignment.entity';
import { Organisation } from 'src/organisation/entities/organisation.entity';
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('admin')
export class Admin {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({unique:true})
  email: string;

  @Column()
  phoneNumber: string;

  @Column({ select: false })
  passwordHash: string;

  @ManyToOne(() => Organisation, (organisation) => organisation.admins)
  @JoinColumn({ name: 'organisationId' })
  organisation: Organisation;

  @Column()
  organisationId: string;

  @OneToMany(
    () => AdminBranchAssignment,
    (adminBranchAssignment) => adminBranchAssignment.admin,
  )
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
