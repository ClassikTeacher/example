import { Module } from '@nestjs/common';
import { AuthService } from '../auth/auth.service';
import { AnalyticsService } from './analytics.service';
import { AnalyticsController } from './analytics.controller';
import { ReposModule } from '../repos/repos.module';
import { ApiModule } from '../api/api.module';

@Module({
  imports: [ReposModule, ApiModule],
  controllers: [AnalyticsController],
  providers: [AnalyticsService, AuthService],
  exports: [AnalyticsService],
})
export class AnalyticsModule {}
