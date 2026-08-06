import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CustomerModule } from './customer/customer.module';
import { AdminModule } from './admin/admin.module';
import { QueueModule } from './queue/queue.module';
import { BranchModule } from './branch/branch.module';
import { DepartmentModule } from './department/department.module';
import { OrganisationModule } from './organisation/organisation.module';
import { AdminBranchAssignmentModule } from './admin_branch_assignment/admin_branch_assignment.module';
import { CustomerQueueAssignmentModule } from './customer_queue_assignment/customer_queue_assignment.module';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { PermissionModule } from './permission/permission.module';
import { RoleModule } from './role/role.module';
import { RolePermissionAssignmentModule } from './role_permission_assignment/role_permission_assignment.module';



@Module({
  imports: [
    ConfigModule.forRoot({isGlobal : true}),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: 5432,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      autoLoadEntities: true,
      synchronize: true, // ❗ use false in production
    }),
    CustomerModule,
    AdminModule,
    QueueModule,
    BranchModule,
    DepartmentModule,
    OrganisationModule,
    AdminBranchAssignmentModule,
    CustomerQueueAssignmentModule,
    AuthModule,
    PermissionModule,
    RoleModule,
    RolePermissionAssignmentModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
