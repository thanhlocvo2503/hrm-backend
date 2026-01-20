import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTeamDto, QueryTeamDto, UpdateTeamDto } from './teams.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class TeamsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateTeamDto) {
    return await this.prisma.team.create({ data: dto });
  }

  async update(dto: UpdateTeamDto, id: number) {
    console.log(dto);
    console.log(id, 'id');

    const dataExists = await this.prisma.team.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!dataExists) throw new NotFoundException('Team not found');

    return await this.prisma.team.update({
      where: { id },
      data: dto,
      select: { id: true },
    });
  }

  async findAll(query: QueryTeamDto) {
    const { search, departmentId, page = 1, limit = 10 } = query;

    const where: Prisma.TeamWhereInput = {
      ...(departmentId && { departmentId }),

      ...(search && {
        name: {
          contains: search,
        },
      }),
    };

    const [teams, total] = await Promise.all([
      this.prisma.team.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { id: 'desc' },
        include: {
          department: { select: { id: true, name: true } },
        },
      }),
      this.prisma.team.count({ where }),
    ]);

    return {
      data: teams,
      meta: {
        page,
        limit,
        total,
      },
    };
  }

  async findOne(id: number) {
    const team = await this.prisma.team.findUnique({
      where: { id },
      select: {
        department: { select: { id: true, name: true } },
        jobDescription: { select: { id: true, name: true } },
      },
    });

    if (!team) {
      throw new NotFoundException('Team not found');
    }

    return team;
  }
  remove(id: number) {
    return this.prisma.team.delete({ where: { id } });
  }
}
