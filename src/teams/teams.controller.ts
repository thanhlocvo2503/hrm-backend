import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { TeamsService } from './teams.service';
import { CreateTeamDto, QueryTeamDto, UpdateTeamDto } from './teams.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Team')
@Controller('teams')
export class TeamsController {
  constructor(private readonly teams: TeamsService) {}

  @Post()
  create(@Body() body: CreateTeamDto) {
    return this.teams.create(body);
  }

  @Put(':id')
  update(@Body() body: UpdateTeamDto, @Param('id', ParseIntPipe) id: number) {
    return this.teams.update(body, id);
  }

  @Get()
  findAll(@Query() query: QueryTeamDto) {
    return this.teams.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.teams.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.teams.remove(id);
  }
}
