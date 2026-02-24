export interface PlanRuleRepoDto {
  id: string;
  status: string;

  name: string;
  template_id: string;
  plan_id: string;

  user_id: string;

  meta: Record<string, unknown>;
  nextMeta: Record<string, unknown> | null;

  status_updated_at?: string;
  meta_updated_at?: string;

  updated_at?: string;
  created_at: string;
}

export interface AddTokensDto {
  email: string;
  tokens: number;
  user_id: number;
}

export interface CancelSubscriptionsDto {
  email: string;
  user_id: number;
}
