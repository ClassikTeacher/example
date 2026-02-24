import { MapRepo, MapRepoConfig } from '../redis.type';

export class JsonMapRepo<T> implements MapRepo<T> {
  constructor(protected readonly _repo: MapRepo<string>) {}

  async getKey(key: string) {
    const value = await this._repo.getKey(key);

    if (value === undefined) {
      return undefined;
    }

    return JSON.parse(value) as T;
  }

  async setKey(key: string, value: T, config?: MapRepoConfig) {
    await this._repo.setKey(key, JSON.stringify(value), config);
  }

  async deleteKey(key: string): Promise<void> {
    await this._repo.deleteKey(key);
  }

  async renameKey(key: string, to: string): Promise<void> {
    await this._repo.renameKey(key, to);
  }
}
