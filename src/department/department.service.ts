import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateDepartmentDto } from './department.dto';

@Injectable()
export class DepartmentService {
  constructor(private readonly prisma: PrismaService) {}
  create(data: CreateDepartmentDto) {
    return this.prisma.department.create({ data });
  }

  findAll() {
    return this.prisma.department.findMany({
      include: {
        teams: { select: { id: true, name: true, departmentId: true } },
      },
    });
  }
}
