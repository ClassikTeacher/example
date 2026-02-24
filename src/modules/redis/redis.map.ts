import { Redis } from 'ioredis';
import { MapRepo, MapRepoConfig } from './redis.type';

export interface Config {
  namespace: string;
}

export class RedisMapRepo implements MapRepo<string> {
  constructor(
    protected readonly _redis: Redis,
    protected readonly _config: Config,
  ) {}

  protected _buildKey(key: string) {
    return this._config.namespace ? `${this._config.namespace}:${key}` : key;
  }

  async getKey(key: string) {
    const value = await this._redis.get(this._buildKey(key));
    return value ?? undefined;
  }

  async setKey(key: string, value: string, config?: MapRepoConfig) {
    const targetKey = this._buildKey(key);

    if (config?.expires) {
      await this._redis
        .multi()
        .set(targetKey, value)
        .expire(targetKey, config.expires)
        .exec()
        .then((r) => r![0]![1] as number);
    } else {
      await this._redis.set(targetKey, value);
    }
  }

  async deleteKey(key: string) {
    await this._redis.del(this._buildKey(key));
  }

  async renameKey(key: string, to: string) {
    await this._redis.rename(this._buildKey(key), this._buildKey(to));
  }
}
