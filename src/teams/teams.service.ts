import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { plainToInstance } from 'class-transformer';
import {
  CreateTeamDto,
  QueryTeamDto,
  TeamListResponseDto,
  TeamResponseDto,
  UpdateTeamDto,
} from './teams.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class TeamsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateTeamDto): Promise<TeamResponseDto> {
    const team = await this.prisma.team.create({
      data: {
        name: dto.name,
        description: dto.description,

        ...(dto.departmentId && {
          department: {
            connect: { id: dto.departmentId },
          },
        }),

        ...(dto.jobDescriptionId && {
          jobDescription: {
            connect: { id: dto.jobDescriptionId },
          },
        }),
      },
      include: {
        department: true,
        jobDescription: true,
        users: true,
      },
    });

    return plainToInstance(TeamResponseDto, team, {
      excludeExtraneousValues: true,
    });
  }

  async update(dto: UpdateTeamDto, id: number): Promise<TeamResponseDto> {
    const team = await this.prisma.team.update({
      where: { id },
      data: dto,
    });

    return plainToInstance(TeamResponseDto, team, {
      excludeExtraneousValues: true,
    });
  }

  async findAll(query: QueryTeamDto): Promise<TeamListResponseDto> {
    const { search, departmentId, userId, page = 1, limit = 10 } = query;

    const where: Prisma.TeamWhereInput = {
      ...(departmentId && { departmentId }),

      ...(userId && {
        users: {
          some: {
            id: userId,
          },
        },
      }),

      ...(search && {
        OR: [
          {
            name: {
              contains: search,
            },
          },
        ],
      }),
    };

    const [teams, total] = await Promise.all([
      this.prisma.team.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { id: 'desc' },
        include: {
          department: true,
          jobDescription: true,
          users: true,
        },
      }),
      this.prisma.team.count({ where }),
    ]);

    return {
      data: plainToInstance(TeamResponseDto, teams, {
        excludeExtraneousValues: true,
      }),
      meta: {
        page,
        limit,
        total,
      },
    };
  }

  async findOne(id: number): Promise<TeamResponseDto> {
    const team = await this.prisma.team.findUnique({
      where: { id },
      include: {
        users: true,
        department: true,
        jobDescription: true,
      },
    });

    if (!team) {
      throw new NotFoundException('Team not found');
    }

    return plainToInstance(TeamResponseDto, team, {
      excludeExtraneousValues: true,
    });
  }
  remove(id: number) {
    return this.prisma.team.delete({ where: { id } });
  }
}
