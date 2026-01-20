import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { ContractsModule } from './contracts/contracts.module';
import { JobDescriptionsModule } from './jobDescriptions/jobDescriptions.module';
import { PerformancesModule } from './performances/performances.module';
import { TeamsModule } from './teams/teams.module';
import { DepartmentModule } from './department/department.module';

@Module({
  imports: [
    PrismaModule,
    UsersModule,
    JobDescriptionsModule,
    PerformancesModule,
    ContractsModule,
    TeamsModule,
    DepartmentModule,
  ],
})
export class AppModule {}
