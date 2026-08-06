import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateBranchDto } from './dto/create-branch.dto';
import { UpdateBranchDto } from './dto/update-branch.dto';
import { Branch } from './entities/branch.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { In, IsNull, Repository } from 'typeorm';
import { OrganisationService } from 'src/organisation/organisation.service';
import { randomBytes } from 'crypto';
import * as QRCode from 'qrcode';
import { ConfigService } from '@nestjs/config';
import { AuthenticatedUser } from 'src/auth/interfaces/jwt-payload.interface';

@Injectable()
export class BranchService {
  constructor(
    @InjectRepository(Branch)
    private readonly branchRepository: Repository<Branch>,
    private readonly organisationService: OrganisationService,
    private readonly configService: ConfigService,
  ) {}

  private generateQrSlug(): string {
    return randomBytes(6).toString('hex');
  }

  async findByIdOrFail(id: string): Promise<Branch> {
    const branch = await this.branchRepository.findOne({
      where: { id },
    });

    if (!branch) {
      throw new NotFoundException('Branch could not be found');
    }

    return branch;
  }

  async getQrCodeBuffer(id: string): Promise<Buffer> {
    const branch = await this.findByIdOrFail(id);
    const frontendUrl = this.configService.get<string>('FRONTEND_URL');
    const joinUrl = `${frontendUrl}/join/${branch.qrSlug}`;

    return QRCode.toBuffer(joinUrl, { type: 'png' });
  }

  async create(createBranchDto: CreateBranchDto, organisationId: string) {
    const organisation =
      await this.organisationService.findByIdOrFail(organisationId);

    const newBranch: Branch = new Branch();
    newBranch.name = createBranchDto.name;
    newBranch.street = createBranchDto.street;
    newBranch.city = createBranchDto.city;
    newBranch.state = createBranchDto.state;
    newBranch.postalCode = createBranchDto.postalCode;
    newBranch.country = createBranchDto.country;
    newBranch.organisationId = organisation.id;
    newBranch.qrSlug = this.generateQrSlug();

    const savedBranch = await this.branchRepository.save(newBranch);

    return savedBranch;
  }

  async findAll() {
    return await this.branchRepository.find();
  }

  async findAllForOrganisation(organisationId: string) {
    return this.branchRepository.find({ where: { organisationId } });
  }

  async findAllForUser(user: AuthenticatedUser) {
    const isGlobal = user.assignments.some((a) => a.isGlobal);

    if (isGlobal) {
      return this.findAllForOrganisation(user.organisationId);
    }

    const branchIds = [
      ...new Set(user.assignments.map((a) => a.branchId).filter(Boolean)),
    ];

    if (!branchIds.length) {
      return [];
    }
    return this.branchRepository.find({
      where: { organisationId: user.organisationId, id: In(branchIds) },
    });
  }

  async findOne(id: string, organisationId: string) {
    const branch = await this.branchRepository.findOne({ where: { id: id } });

    if (!branch || branch.organisationId !== organisationId) {
      throw new NotFoundException('Branch could not be found');
    }

    return branch;
  }

  async update(
    id: string,
    updateBranchDto: UpdateBranchDto,
    organisationId: string,
  ) {
    const foundBranch = await this.findOne(id, organisationId);

    Object.assign(foundBranch, updateBranchDto);

    return this.branchRepository.save(foundBranch);
  }

  async remove(id: string, organisationId: string) {
    const branch = await this.findOne(id, organisationId);

    const branchCount = await this.branchRepository.count({
      where: { organisationId },
    });

    if (branchCount <= 1) {
      throw new ForbiddenException(
        'Cannot delete the last branch for this organisation',
      );
    }

    return this.branchRepository.remove(branch);
  }
}
