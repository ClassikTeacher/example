import Redis from 'ioredis';

import { Global, Module, Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

const provider: Provider = {
  provide: 'REDIS',
  useFactory(configService: ConfigService): Redis {
    return new Redis({
      host: configService.getOrThrow<string>('REDIS_HOST'),
      port: configService.getOrThrow<number>('REDIS_PORT'),
      keyPrefix: configService.getOrThrow<string>('REDIS_NAMESPACE'),
    });
  },
  inject: [ConfigService],
};

@Global()
@Module({
  providers: [provider],
  exports: [provider],
})
export class RedisModule {}
