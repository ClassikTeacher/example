import { Inject, Injectable } from '@nestjs/common';

import { PostgresService } from 'src/modules/postgres/postgres.service';
import { AuthRepo } from './auth.repo';
import { EmployeeRepo } from './employee.repo';
import Redis from 'ioredis';
import { JsonMapRepo } from '../redis/adapters/json-map.redis';
import { RedisMapRepo } from '../redis/redis.map';
import { MapRepo } from '../redis/redis.type';
import { UsersDataBackendDto } from '../users/dto/user.dto';
import { ActionRepo } from './action.repos';
import { UsersEventsDto } from '../analytics/dto/analytics.dto';

@Injectable()
export class ReposService {
  public readonly authRepo: AuthRepo;
  public readonly employeeRepo: EmployeeRepo;
  public readonly actionRepo: ActionRepo;
  public readonly allUsersRepo: MapRepo<UsersDataBackendDto>;
  public readonly userDataMap: MapRepo<UsersDataBackendDto>;
  public readonly AnalyticsRepo: MapRepo<UsersEventsDto>;

  constructor(
    protected readonly _postgresRepo: PostgresService,
    @Inject('REDIS') private readonly _redis: Redis,
  ) {
    this.employeeRepo = new EmployeeRepo(_postgresRepo);
    this.authRepo = new AuthRepo(_postgresRepo);
    this.actionRepo = new ActionRepo(_postgresRepo);
    this.allUsersRepo = new JsonMapRepo(
      new RedisMapRepo(this._redis, {
        namespace: 'users',
      }),
    );
    this.userDataMap = new JsonMapRepo(
      new RedisMapRepo(this._redis, { namespace: 'user_data' }),
    );
    this.AnalyticsRepo = new JsonMapRepo(
      new RedisMapRepo(this._redis, {
        namespace: 'analytics',
      }),
    );
  }
}
