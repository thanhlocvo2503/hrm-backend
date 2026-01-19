import { Injectable } from '@nestjs/common';
import { CreateContractDto } from './dto/create-contract.dto';
import { UpdateContractDto } from './dto/update-contract.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { QueryDto } from './dto/query.dto';
@Injectable()
export class ContractsService {
  constructor(private readonly prisma: PrismaService) {}
  create(data: CreateContractDto) {
    return this.prisma.contract.create({ data });
    // return data;
  }

  findAll(query: QueryDto) {
    const skip = (query.page - 1) * query.limit;
    const take = query.limit;
    const where = {
      name: query.name ? { contains: query.name } : undefined,
    };
    return this.prisma.contract.findMany({
      where,
      skip,
      take,
      orderBy: { name: query.order },
    });
  }

  findOne(id: number) {
    return this.prisma.contract.findUnique({ where: { id } });
  }

  update(id: number, updateContractDto: UpdateContractDto) {
    return this.prisma.contract.update({
      where: { id },
      data: updateContractDto,
    });
  }
  remove(id: number) {
    return this.prisma.contract.delete({ where: { id } });
  }
}
