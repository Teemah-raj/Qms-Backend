import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAdminDto } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from './entities/admin.entity';
import { OrganisationService } from 'src/organisation/organisation.service';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Admin)
    private readonly adminRepository: Repository<Admin>,
    private readonly organisationService: OrganisationService,
  ) {}

  async findByIdOrFail(id: string): Promise<Admin> {
    const admin = await this.adminRepository.findOne({
      where: { id },
    });

    if (!admin) {
      throw new NotFoundException('Admin could not be found');
    }

    return admin;
  }

  async create(createAdminDto: CreateAdminDto) {
    const organisation = await this.organisationService.findByIdOrFail(
      createAdminDto.organisationId,
    );

    const newAdmin: Admin = new Admin();
    newAdmin.name = createAdminDto.name;
    newAdmin.email = createAdminDto.email;
    newAdmin.phoneNumber = createAdminDto.phoneNumber;
    newAdmin.organisationId = organisation.id;
    const savedAdmin = await this.adminRepository.save(newAdmin);

    return savedAdmin;
  }

  async findAll() {
    return await this.adminRepository.find();
  }

  async findOne(id: string) {
    return await this.adminRepository.findOne({ where: { id: id } });
  }

  async update(id: string, updateAdminDto: UpdateAdminDto) {
    const foundAdmin: Admin = await this.adminRepository.findOneOrFail({
      where: { id: id },
    });
    foundAdmin.name = updateAdminDto.name || '';
    foundAdmin.email = updateAdminDto.email || '';
    foundAdmin.phoneNumber = updateAdminDto.phoneNumber || '';

    if (updateAdminDto.organisationId) {
      foundAdmin.organisation = await this.organisationService.findByIdOrFail(
        updateAdminDto.organisationId,
      );
    }

    const savedAdmin = await this.adminRepository.save(foundAdmin);

    return savedAdmin;
  }

  remove(id: string) {
    return this.adminRepository.delete(id);
  }
}
