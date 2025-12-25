import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PermitApplication } from './entities/permit-application.entity';
import { CreatePermitApplicationDto } from './dto/create-permit-application.dto';
import { UpdatePermitApplicationDto } from './dto/update-permit-application.dto';

@Injectable()
export class PermitsService {
  constructor(
    @InjectRepository(PermitApplication)
    private permitRepository: Repository<PermitApplication>,
  ) {}

  async create(
    createPermitDto: CreatePermitApplicationDto,
  ): Promise<PermitApplication> {
    const permit = this.permitRepository.create({
      ...createPermitDto,
      application_status: 'Pending' as any,
    });

    return await this.permitRepository.save(permit);
  }

  async findAll(): Promise<PermitApplication[]> {
    return await this.permitRepository.find({
      order: {
        submitted_at: 'DESC',
      },
    });
  }

  async findOne(id: number): Promise<PermitApplication> {
    return await this.permitRepository.findOne({ where: { id } });
  }

  async update(
    id: number,
    updatePermitDto: UpdatePermitApplicationDto,
  ): Promise<PermitApplication> {
    const permit = await this.findOne(id);
    if (!permit) {
      throw new NotFoundException(`Permit with ID ${id} not found`);
    }

    Object.assign(permit, updatePermitDto);
    return await this.permitRepository.save(permit);
  }

  async remove(id: number): Promise<void> {
    await this.permitRepository.delete(id);
  }
}
