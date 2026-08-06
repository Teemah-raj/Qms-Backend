import { AdminBranchAssignment } from 'src/admin_branch_assignment/entities/admin_branch_assignment.entity';
import { Department } from 'src/department/entities/department.entity';
import { Organisation } from 'src/organisation/entities/organisation.entity';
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

@Entity('branch')
export class Branch {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({nullable: true})
  name:string;

  @Column()
  street: string;

  @Column()
  city: string;

  @Column()
  state: string;

  @Column()
  postalCode: string;

  @Column()
  country: string;

  @Column({unique: true, nullable:true})
  qrSlug: string;

  @ManyToOne(() => Organisation, (organisation) => organisation.branches)
  @JoinColumn({ name: 'organisationId' })
  organisation: Organisation;

  @Column()
  organisationId: string;

  @OneToMany(() => Department, (department) => department.branch)
  departments: Department[];

  @OneToMany(
    () => AdminBranchAssignment,
    (adminBranchAssignment) => adminBranchAssignment.branch,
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
