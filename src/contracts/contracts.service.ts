import { Injectable } from '@nestjs/common';
import { CreateContractDto } from './dto/create-contract.dto';
import { UpdateContractDto } from './dto/update-contract.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ContractsService {
  constructor(private readonly prisma: PrismaService) {}
  create(data: CreateContractDto) {
    return this.prisma.contract.create({ data });
  }

  async findAll(query: { name?: string; page: number; limit: number }) {
    const skip = (query.page - 1) * query.limit;
    const take = query.limit;

    const [data, total] = await Promise.all([
      this.prisma.contract.findMany({
        where: {
          name: query.name ? { contains: query.name } : undefined,
        },
        skip,
        take,
      }),
      this.prisma.contract.count({
        where: {
          name: query.name ? { contains: query.name } : undefined,
        },
      }),
    ]);

    return {
      data,
      pagination: {
        total,
        page: query.page,
        limit: query.limit,
        totalPages: Math.ceil(total / query.limit),
      },
    };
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
