import { Module } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CustomerController } from './customer.controller';
import { Customer } from './entities/customer.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CustomerQueueAssignment } from 'src/customer_queue_assignment/entities/customer_queue_assignment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Customer, CustomerQueueAssignment])],
  controllers: [CustomerController],
  providers: [CustomerService],
  exports: [CustomerService],
})
export class CustomerModule {}
