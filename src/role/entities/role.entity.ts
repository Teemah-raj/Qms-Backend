import { AdminBranchAssignment } from 'src/admin_branch_assignment/entities/admin_branch_assignment.entity';
import { RolePermissionAssignment } from 'src/role_permission_assignment/entities/role_permission_assignment.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('role')
export class Role {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ default: false })
  isGlobal: boolean;

  @OneToMany(
    () => RolePermissionAssignment,
    (rolePermissionAssignment) => rolePermissionAssignment.role,
  )
  rolePermissionAssignments: RolePermissionAssignment[];

  @OneToMany(() => AdminBranchAssignment, (assignment) => assignment.role)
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
