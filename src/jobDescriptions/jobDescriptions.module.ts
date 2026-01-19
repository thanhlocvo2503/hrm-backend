import { Module } from '@nestjs/common';
import { JobDescriptionsController } from './jobDescriptions.controller';
import { JobDescriptionsService } from './jobDescriptions.service';

@Module({
  controllers: [JobDescriptionsController],
  providers: [JobDescriptionsService],
})
export class JobDescriptionsModule {}
