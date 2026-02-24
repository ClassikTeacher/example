export interface ApikeyDto {
  action: 'enable' | 'disable';
  key_id: number;
  user_id: number;
  email: string;
}
export interface ApiKeysType {
  deleted_at: string;
  key_id: number;
  last_used_at: string;
  created_at: string;
  name: string;
  status: string;
}
