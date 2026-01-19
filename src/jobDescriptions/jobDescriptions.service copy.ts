import { Prisma } from '@prisma/client';
import { Injectable, NotFoundException } from '@nestjs/common';

// Services
import { PrismaService } from '../prisma/prisma.service';

// Dto
import { CreateJobDescriptionDto, QueryDto } from './jobDescriptions.dto';

@Injectable()
export class JobDescriptionsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll({ search = '', page = 1, limit = 10 }: QueryDto) {
    const where: Prisma.JobDescriptionWhereInput = {
      ...(search && { name: { contains: search } }),
    };

    if (page < 1) page = 1;
    if (limit < 1) limit = 10;

    const skip = (page - 1) * limit;

    const [data, count] = await Promise.all([
      this.prisma.jobDescription.findMany({ where, skip, take: limit }),
      this.prisma.jobDescription.count({ where, skip, take: limit }),
    ]);

    return { data, pagination: { page, limit, totalRecords: count } };
  }

  async create(data: CreateJobDescriptionDto) {
    return await this.prisma.jobDescription.create({ data });
  }

  async findOne(id: number) {
    const data = await this.prisma.jobDescription.findUnique({ where: { id } });

    if (!data) throw new NotFoundException('Job description not found');

    return data;
  }

  async update(id: number, data: CreateJobDescriptionDto) {
    const dataExists = await this.prisma.jobDescription.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!dataExists) throw new NotFoundException('Job description not found');

    return this.prisma.jobDescription.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    const dataExists = await this.prisma.jobDescription.findUnique({
      where: { id },
    });

    if (!dataExists) throw new NotFoundException('Job description not found');

    return this.prisma.jobDescription.delete({
      where: { id },
      select: { id: true },
    });
  }
}
