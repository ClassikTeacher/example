import { Module } from '@nestjs/common';
import { ReposService } from './repos.service';
import { PostgresModule } from '../postgres/postgres.module';
import { RedisModule } from '../redis/redis.module';

@Module({
  imports: [PostgresModule, RedisModule],
  providers: [ReposService],
  exports: [ReposService],
})
export class ReposModule {}
