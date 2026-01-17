import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { JobDescriptionsModule } from './jobDescriptions/jobDescriptions.module';
import { PerformancesModule } from './performances/performances.module';

@Module({
  imports: [
    PrismaModule,
    UsersModule,
    JobDescriptionsModule,
    PerformancesModule,
  ],
})
export class AppModule {}
