import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

// Services
import { PerformancesService } from './performances.service';

// Dto
import {
  CreatePerformanceDto,
  QueryDto,
  UpdatePerformanceDto,
} from './performances.dto';

@ApiTags('Performances')
@Controller('performances')
export class PerformancesController {
  constructor(private readonly performances: PerformancesService) {}

  @Get()
  async findAll(@Query() query: QueryDto) {
    return await this.performances.findAll(query);
  }

  @Get('total-efficiency')
  async totalEfficiency(@Query() { user }: QueryDto) {
    return await this.performances.totalEfficiency(user);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return await this.performances.findOne(id);
  }

  @Post()
  async create(@Body() body: CreatePerformanceDto) {
    return await this.performances.create(body);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdatePerformanceDto,
  ) {
    return await this.performances.update(id, body);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return await this.performances.delete(id);
  }
}
