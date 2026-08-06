import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateQueueDto } from './dto/create-queue.dto';
import { UpdateQueueDto } from './dto/update-queue.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Queue } from './entities/queue.entity';
import { Repository } from 'typeorm';
import { DepartmentService } from 'src/department/department.service';

@Injectable()
export class QueueService {
  constructor(
    @InjectRepository(Queue)
    private readonly queueRepository: Repository<Queue>,
    private readonly departmentService: DepartmentService,
  ) {}

  async findByIdOrFail(id: string): Promise<Queue> {
    const queue = await this.queueRepository.findOne({
      where: { id },
    });

    if (!queue) {
      throw new NotFoundException('Queue could not be found');
    }

    return queue;
  }

  async create(createQueueDto: CreateQueueDto) {
    const department = await this.departmentService.findByIdOrFail(
      createQueueDto.departmentId,
    );

    const newQueue: Queue = new Queue();
    newQueue.queueNumber = createQueueDto.queueNumber;
    newQueue.queueDate = createQueueDto.queueDate;
    newQueue.departmentId = department.id;
    const savedQueue = await this.queueRepository.save(newQueue);

    return savedQueue;
  }

  async findAll() {
    return await this.queueRepository.find();
  }

  async findOne(id: string) {
    return await this.queueRepository.findOne({ where: { id: id } });
  }

  async update(id: string, updateQueueDto: UpdateQueueDto) {
    const foundQueue: Queue = await this.queueRepository.findOneOrFail({
      where: { id: id },
    });

    Object.assign(foundQueue, updateQueueDto);

    if (updateQueueDto.departmentId) {
      foundQueue.department = await this.departmentService.findByIdOrFail(
        updateQueueDto.departmentId,
      );
    }

    return this.queueRepository.save(foundQueue);
}

  remove(id: string) {
    return this.queueRepository.delete(id);
  }
}
