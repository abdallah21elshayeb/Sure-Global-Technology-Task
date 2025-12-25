import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { PermitsService } from './permits.service';
import { CreatePermitApplicationDto } from './dto/create-permit-application.dto';
import { UpdatePermitApplicationDto } from './dto/update-permit-application.dto';

@Controller('api/permits')
export class PermitsController {
  constructor(private readonly permitsService: PermitsService) {}

  @Post()
  create(@Body() createPermitDto: CreatePermitApplicationDto) {
    return this.permitsService.create(createPermitDto);
  }

  @Get()
  findAll() {
    return this.permitsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.permitsService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePermitDto: UpdatePermitApplicationDto,
  ) {
    return this.permitsService.update(id, updatePermitDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.permitsService.remove(id);
  }
}
