import { PartialType } from '@nestjs/mapped-types';
import { CreateCustomerQueueAssignmentDto } from './create-customer_queue_assignment.dto';

export class UpdateCustomerQueueAssignmentDto extends PartialType(CreateCustomerQueueAssignmentDto) {}
