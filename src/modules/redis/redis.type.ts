export interface MapRepoConfig {
  expires?: number;
}

export interface MapRepo<T = unknown> {
  getKey(key: string): Promise<T | undefined>;
  setKey(key: string, value: T, config?: MapRepoConfig): Promise<void>;
  deleteKey(key: string): Promise<void>;
  renameKey(key: string, to: string): Promise<void>;
}
