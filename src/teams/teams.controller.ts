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
import { TeamsService } from './teams.service';
import { CreateTeamDto, QueryTeamDto, UpdateTeamDto } from './teams.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Teams')
@Controller('teams')
export class TeamsController {
  constructor(private readonly teams: TeamsService) {}

  @Post()
  async create(@Body() body: CreateTeamDto) {
    return await this.teams.create(body);
  }

  @Patch(':id')
  async update(
    @Body() body: UpdateTeamDto,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return await this.teams.update(body, id);
  }

  @Get()
  async findAll(@Query() query: QueryTeamDto) {
    return await this.teams.findAll(query);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return await this.teams.findOne(id);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return await this.teams.remove(id);
  }
}
