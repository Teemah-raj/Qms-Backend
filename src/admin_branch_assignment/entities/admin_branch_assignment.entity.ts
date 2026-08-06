import { Admin } from 'src/admin/entities/admin.entity';
import { Branch } from 'src/branch/entities/branch.entity';
import { Department } from 'src/department/entities/department.entity';
import { Role } from 'src/role/entities/role.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('admin_branches')
export class AdminBranchAssignment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Admin, (admin) => admin.adminBranchAssignments, { onDelete: 'CASCADE' })
  admin: Admin;

  @Column({ nullable: false })
  adminId: string;

  @ManyToOne(() => Branch, (branch) => branch.adminBranchAssignments)
  branch: Branch;

  @Column({ nullable: true })
  branchId: string;

  @ManyToOne(
    () => Department,
    (department) => department.adminBranchAssignments,
  )
  department: Department;

  @Column({ nullable: true })
  departmentId: string;

  @ManyToOne(() => Role, (role) => role.adminBranchAssignments)
  role: Role;

  @Column({ nullable: false })
  roleId: string;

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
