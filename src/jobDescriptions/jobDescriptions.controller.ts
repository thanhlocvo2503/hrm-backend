import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

// Services
import { JobDescriptionsService } from './jobDescriptions.service';

// Dto
import {
  CreateJobDescriptionDto,
  QueryDto,
  UpdateJobDescriptionDto,
} from './jobDescriptions.dto';

@ApiTags('Job Descriptions')
@Controller('job-descriptions')
export class JobDescriptionsController {
  constructor(private readonly jobDescriptions: JobDescriptionsService) {}

  @Get()
  async findAll(@Query() query: QueryDto) {
    return await this.jobDescriptions.findAll(query);
  }

  @Get(':id')
  async findOne(@Param('id') id: number) {
    return await this.jobDescriptions.findOne(id);
  }

  @Post()
  async create(@Body() body: CreateJobDescriptionDto) {
    return await this.jobDescriptions.create(body);
  }

  @Patch(':id')
  async update(@Body() body: UpdateJobDescriptionDto, @Param('id') id: number) {
    return await this.jobDescriptions.update(id, body);
  }

  @Delete(':id')
  async remove(@Param('id') id: number) {
    return await this.jobDescriptions.remove(id);
  }
}
