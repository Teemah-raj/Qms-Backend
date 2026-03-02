import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { UpdateDepartmentDto } from './dto/update-department.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Department } from './entities/department.entity';
import { Repository } from 'typeorm';
import { BranchService } from 'src/branch/branch.service';

@Injectable()
export class DepartmentService {
  constructor(
    @InjectRepository(Department)
    private readonly departmentRepository: Repository<Department>,
    private readonly branchService: BranchService,
  ) {}

  async findByIdOrFail(id: string): Promise<Department> {
    const department = await this.departmentRepository.findOne({
      where: { id },
    });

    if (!department) {
      throw new NotFoundException('Department could not be found');
    }

    return department;
  }

  async create(createDepartmentDto: CreateDepartmentDto) {
    const branch = await this.branchService.findByIdOrFail(
      createDepartmentDto.branchId,
    );

    const newDepartment: Department = new Department();
    newDepartment.name = createDepartmentDto.name;
    newDepartment.email = createDepartmentDto.email;
    newDepartment.phoneNumber = createDepartmentDto.phoneNumber;
    newDepartment.branchId = branch.id;
    const savedDepartment = await this.departmentRepository.save(newDepartment);

    return savedDepartment;
  }

  async findAll() {
    return await this.departmentRepository.find();
  }

  async findOne(id: string) {
    return await this.departmentRepository.findOne({ where: { id: id } });
  }

  async update(id: string, updateDepartmentDto: UpdateDepartmentDto) {
    const foundDepartment: Department =
      await this.departmentRepository.findOneOrFail({
        where: { id: id },
      });
    foundDepartment.name = updateDepartmentDto.name || '';
    foundDepartment.email = updateDepartmentDto.email || '';
    foundDepartment.phoneNumber = updateDepartmentDto.phoneNumber || '';

    if (updateDepartmentDto.branchId) {
      foundDepartment.branch = await this.branchService.findByIdOrFail(
        updateDepartmentDto.branchId,
      );
    }

    const savedDepartment =
      await this.departmentRepository.save(foundDepartment);

    return savedDepartment;
  }

  remove(id: string) {
    return this.departmentRepository.delete(id);
  }
}
