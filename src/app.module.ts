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



@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '5432'),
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
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
