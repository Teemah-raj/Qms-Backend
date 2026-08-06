import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrganisationDto } from './dto/create-organisation.dto';
import { UpdateOrganisationDto } from './dto/update-organisation.dto';
import { Organisation } from './entities/organisation.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class OrganisationService {
  constructor(
    @InjectRepository(Organisation)
    private readonly organisationRepository: Repository<Organisation>,
  ) {}

  async create(createOrganisationDto: CreateOrganisationDto) {
    const newOrganisation: Organisation = new Organisation();
    newOrganisation.name = createOrganisationDto.name;
    newOrganisation.email = createOrganisationDto.email;
    newOrganisation.phoneNumber = createOrganisationDto.phoneNumber;

    try {
      const savedOrganisation =
        await this.organisationRepository.save(newOrganisation);

      return savedOrganisation;
    } catch (error: any) {
      if (error.code === '23505') {
        throw new ConflictException(
          'An organisation with this email already exists',
        );
      }
      throw error;
    }
  }

  async findByIdOrFail(id: string): Promise<Organisation> {
    const organisation = await this.organisationRepository.findOne({
      where: { id },
    });

    if (!organisation) {
      throw new NotFoundException('Organisation could not be found');
    }

    return organisation;
  }

  async findAll() {
    return await this.organisationRepository.find();
  }

  async findOne(id: string) {
    return await this.organisationRepository.findOne({ where: { id: id } });
  }

  async update(id: string, updateOrganisationDto: UpdateOrganisationDto) {
    const foundOrganisation: Organisation = await this.organisationRepository.findOneOrFail({
      where: { id: id },
    });

    Object.assign(foundOrganisation, updateOrganisationDto);

    return this.organisationRepository.save(foundOrganisation);
}

  remove(id: string) {
    return this.organisationRepository.delete(id);
  }
}
