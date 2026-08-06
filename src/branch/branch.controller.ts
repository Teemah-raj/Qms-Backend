import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Res,
} from '@nestjs/common';
import { BranchService } from './branch.service';
import { CreateBranchDto } from './dto/create-branch.dto';
import { UpdateBranchDto } from './dto/update-branch.dto';
import { RequirePermission } from 'src/auth/decorators/require-permission.decorator';
import { ApiBearerAuth } from '@nestjs/swagger';
import type { Response } from 'express';
import { Public } from 'src/auth/decorators/public.decorator';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import type { AuthenticatedUser } from 'src/auth/interfaces/jwt-payload.interface';

@ApiBearerAuth()
@Controller('branch')
export class BranchController {
  constructor(private readonly branchService: BranchService) {}

  @RequirePermission('branches:create')
  @Post()
  create(@Body() createBranchDto: CreateBranchDto, @CurrentUser() user: AuthenticatedUser) {
    return this.branchService.create(createBranchDto, user.organisationId);
  }

  @Get()
  findAll(@CurrentUser() user: AuthenticatedUser) {
    return this.branchService.findAllForUser(user);;
  }

  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.branchService.findOne(id, user.organisationId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateBranchDto: UpdateBranchDto, @CurrentUser() user:AuthenticatedUser) {
    return this.branchService.update(id, updateBranchDto, user.organisationId);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser() user:AuthenticatedUser) {
    return this.branchService.remove(id, user.organisationId);
  }

  @Public()
  @Get(':id/qr-code')
  async getQrCode(@Param('id') id: string, @Res() res: Response) {
    const buffer = await this.branchService.getQrCodeBuffer(id);
    res.set('Content-Type', 'image/png');
    res.send(buffer);
  }
}
