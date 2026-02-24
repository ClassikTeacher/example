import { UserEventDto } from 'src/modules/analytics/dto/analytics.dto';
import { AssignedPlan } from '../types/plan.types';
import { PlanRuleRepoDto } from './plan.dto';
import { ApiKeysType } from './api-key.dto';

export interface UsersDataBackendDto {
  users: UserDataDto[];
  billing: { [userId: string]: (BaseResourceEntity[] | undefined)[] };
  plans: Record<string, AssignedPlan[]>;
}

export interface UserDataBackendDto {
  user: UserDataDto;
  billing: (BaseResourceEntity[] | undefined)[];
  plan: AssignedPlan[];
  userEvents: UserEventDto[];
}

export interface UserDataDto {
  id: number;
  email: string;
  created_at: Date;
  is_active: boolean;
  stripe_customer_id: string | null;
  billing_plan_rules: PlanRuleRepoDto[];
  api_keys: ApiKeysType[];
}

export type UserResourceConfig = {
  per?: 'second' | 'minute' | 'hour' | 'day';
};

export interface ResourceRepoDto {
  id: string;
  key: string;

  owner: string;
  type: string;
  name: string;
  tag: string;

  priority: number;

  title: string | null;
  description: string | null;

  limit: number;
  exhaust: number;
  overdraft: number;

  isLimited: boolean;
  isExhausted: boolean;

  isExact: boolean;
  isStrict: boolean;

  config: Record<string, unknown> | null;
}

export interface UserResourceRepoDto extends ResourceRepoDto {
  id: string;
  userId: string;

  createdAt: string;
  updatedAt: string;
}

export type BaseResourceEntityDto = ResourceRepoDto & { userId?: string };

export interface BaseQuotaMaxResourceEntityDto extends BaseResourceEntityDto {
  type: 'quota.max';
}

export interface BaseQuotaMaxTimingResourceEntityDto
  extends BaseResourceEntityDto {
  type: 'quota.max.timing';
  config: {
    per: 'day' | 'hour' | 'minute' | 'second';
  };
}

export type BaseResourceEntity =
  | BaseQuotaMaxTimingResourceEntityDto
  | BaseQuotaMaxResourceEntityDto;

export type ResourceType = BaseResourceEntity['type'];

export interface cancelUserSubscription {
  user_id: number;
}
