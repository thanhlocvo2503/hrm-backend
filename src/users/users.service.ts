import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto, UpdateUserDto, QueryUserDto } from './user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateUserDto) {
    return await this.prisma.user.create({ data });
  }

  async update(dto: UpdateUserDto, id: number) {
    const dataExists = await this.prisma.user.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!dataExists) throw new NotFoundException('User not found');

    return await this.prisma.user.update({
      where: { id },
      data: dto,
      select: { id: true },
    });
  }

  async findAll(query: QueryUserDto) {
    const { search, role, teamId, page = 1, limit = 10 } = query;

    const where = {
      ...(role && { role }),
      ...(teamId && { teamId }),
      ...(search && {
        OR: [{ name: { contains: search } }, { email: { contains: search } }],
      }),
    };

    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { id: 'desc' },
        include: {
          team: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      }),
      this.prisma.user.count({ where }),
    ]);

    return {
      data: users,
      meta: {
        page,
        limit,
        total,
      },
    };
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        team: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  remove(id: number) {
    return this.prisma.user.delete({ where: { id } });
  }
}
