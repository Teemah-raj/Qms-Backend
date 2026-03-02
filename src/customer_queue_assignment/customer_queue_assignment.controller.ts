import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CustomerQueueAssignmentService } from './customer_queue_assignment.service';
import { CreateCustomerQueueAssignmentDto } from './dto/create-customer_queue_assignment.dto';
import { UpdateCustomerQueueAssignmentDto } from './dto/update-customer_queue_assignment.dto';

@Controller('customer-queue-assignment')
export class CustomerQueueAssignmentController {
  constructor(private readonly customerQueueAssignmentService: CustomerQueueAssignmentService) {}

  @Post()
  create(@Body() createCustomerQueueAssignmentDto: CreateCustomerQueueAssignmentDto) {
    return this.customerQueueAssignmentService.create(createCustomerQueueAssignmentDto);
  }

  @Get()
  findAll() {
    return this.customerQueueAssignmentService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.customerQueueAssignmentService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCustomerQueueAssignmentDto: UpdateCustomerQueueAssignmentDto) {
    return this.customerQueueAssignmentService.update(id, updateCustomerQueueAssignmentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.customerQueueAssignmentService.remove(id);
  }
}
