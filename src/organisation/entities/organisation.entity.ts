import { Admin } from 'src/admin/entities/admin.entity';
import { Branch } from 'src/branch/entities/branch.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('organisation')
export class Organisation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({unique:true})
  email: string;

  @Column()
  phoneNumber: string;

  @OneToMany(() => Branch, (branch) => branch.organisation)
  branches: Branch[];

  @OneToMany(() => Admin, (admin) => admin.organisation)
  admins: Admin[];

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
