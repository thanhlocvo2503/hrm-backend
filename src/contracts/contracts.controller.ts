import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ContractsService } from './contracts.service';
import {
  CreateContractDto,
  QueryDto,
  UpdateContractDto,
} from './dto/contract.dto';

@ApiTags('Contracts')
@Controller('contracts')
export class ContractsController {
  constructor(private readonly contractsService: ContractsService) {}

  @Post()
  async create(@Body() createContractDto: CreateContractDto) {
    return await this.contractsService.create(createContractDto);
  }

  @Get()
  async findAll(@Query() query: QueryDto) {
    return await this.contractsService.findAll(query);
  }

  @Get(':id')
  async findOne(@Param('id') id: number) {
    return await this.contractsService.findOne(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() updateContractDto: UpdateContractDto,
  ) {
    return await this.contractsService.update(id, updateContractDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: number) {
    return await this.contractsService.remove(id);
  }
}
