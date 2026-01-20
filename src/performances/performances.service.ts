import { Injectable, NotFoundException } from '@nestjs/common';

// Services
import { PrismaService } from '../prisma/prisma.service';

// Dto
import {
  CreatePerformanceDto,
  QueryDto,
  UpdatePerformanceDto,
} from './performances.dto';
import { Prisma } from '@prisma/client';
import { taskPerformance } from 'src/common/converter';

@Injectable()
export class PerformancesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll({ search = '', user, page = 1, limit = 10 }: QueryDto) {
    const where: Prisma.PerformanceWhereInput = {
      ...(search && { taskName: { contains: search } }),
      ...(user && { userId: user }),
    };

    if (page < 1) page = 1;
    if (limit < 1) limit = 10;

    const skip = (page - 1) * limit;

    const [data, count] = await Promise.all([
      this.prisma.performance.findMany({ where, skip, take: limit }),
      this.prisma.performance.count({ where }),
    ]);

    return {
      data,
      pagination: { page, limit, totalRecords: count },
    };
  }

  async create(data: CreatePerformanceDto) {
    const payload = {
      ...data,
      ...(data.assignDate && { assignDate: new Date(data.assignDate) }),
      ...(data.estimateCompleteDate && {
        estimateCompleteDate: new Date(data.estimateCompleteDate),
      }),
      ...(data.completeDate && { completeDate: new Date(data.completeDate) }),
      efficiency:
        taskPerformance(
          data.assignDate,
          data.estimateCompleteDate,
          data.completeDate,
        ) || 0,
    };

    return await this.prisma.performance.create({ data: payload });
  }

  async findOne(id: number) {
    const data = await this.prisma.performance.findUnique({ where: { id } });

    if (!data) throw new NotFoundException('Job description not found');

    return data;
  }

  async update(id: number, data: UpdatePerformanceDto) {
    const dataExists = await this.prisma.performance.findUnique({
      where: { id },
    });

    if (!dataExists) throw new NotFoundException('Job description not found');

    const payload = {
      ...data,
      ...(data.assignDate && { assignDate: new Date(data.assignDate) }),
      ...(data.estimateCompleteDate && {
        estimateCompleteDate: new Date(data.estimateCompleteDate),
      }),
      ...(data.completeDate && { completeDate: new Date(data.completeDate) }),
    };

    return this.prisma.performance.update({
      where: { id },
      data: payload,
      select: { id: true },
    });
  }

  async delete(id: number) {
    return this.prisma.performance.delete({ where: { id } });
  }

  async totalEfficiency(userId: number) {
    const where: Prisma.PerformanceWhereInput = {
      completeDate: { not: null },
      ...(userId && { userId }),
    };

    console.log(userId);

    const [total, count] = await Promise.all([
      this.prisma.performance.aggregate({
        where,
        _sum: {
          efficiency: true,
        },
      }),

      this.prisma.performance.count(),
    ]);

    return {
      total: total._sum.efficiency || 0,
      count,
      averagePerformance: total._sum.efficiency / count || 0,
    };
  }
}
