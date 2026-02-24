import { Module } from '@nestjs/common';
import { AuthService } from '../auth/auth.service';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { ReposModule } from '../repos/repos.module';
import { ApiModule } from '../api/api.module';
import { AnalyticsModule } from '../analytics/analytics.module';

@Module({
  imports: [ReposModule, ApiModule, AnalyticsModule],
  controllers: [UsersController],
  providers: [UsersService, AuthService],
  exports: [UsersService],
})
export class UsersModule {}
