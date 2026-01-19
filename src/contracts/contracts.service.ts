import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import {
  CreateContractDto,
  QueryDto,
  UpdateContractDto,
} from './dto/contract.dto';

@Injectable()
export class ContractsService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: CreateContractDto) {
    return this.prisma.contract.create({ data });
  }

  async findAll({ page, limit, name, order }: QueryDto) {
    if (page < 1) page = 1;
    if (limit < 1) limit = 10;
    const skip = (page - 1) * limit;
    const take = limit;
    const where = {
      name: name ? { contains: name } : undefined,
    };

    const [data, total] = await Promise.all([
      this.prisma.contract.findMany({
        where,
        skip,
        take,
        orderBy: { name: order },
      }),
      this.prisma.contract.count({ where }),
    ]);

    return {
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: number) {
    return await this.prisma.contract.findUnique({ where: { id } });
  }

  async update(id: number, updateContractDto: UpdateContractDto) {
    return await this.prisma.contract.update({
      where: { id },
      data: updateContractDto,
    });
  }
  async remove(id: number) {
    return await this.prisma.contract.delete({ where: { id } });
  }
}
