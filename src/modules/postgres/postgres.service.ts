import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/postgres/index';

@Injectable()
export class PostgresService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    await this.$connect();
  }
}
