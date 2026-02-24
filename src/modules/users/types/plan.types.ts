export type CallbackData = Partial<{
  [k in AllCallbacks['type']]: Omit<
    Extract<AllCallbacks, { type: k }>,
    'type'
  > extends infer V
    ? { [v in keyof V]: V[v] | null }
    : never;
}>;

export type AssignedPlan = {
  key: string;
  features: {
    id: string;
    name: string;
    status: PlanRuleStatus;
    callback: CallbackData;
  }[];
};

export type AddTokensType = {
  email: string;
  key: 'plnr_addon-040224';
  user_id: string;
  payment: {
    type: 'nowpayments' | 'stripe' | 'none';
    customer: string;
  };
  resource: {
    tokens: number;
    exhaust: number;
    overdraft: number;
    product: proudctEnum;
  };
};

export type CancelSubscription = {
  key: 'plnr_developer-040224';
  user_id: string;
  email: string;
};

export type RuleStatusCallback = {
  type: 'rule/status';
  status: 'pending' | 'idle' | 'waiting' | 'failed';
};

export type AddonOptionCallback = {
  type: 'option/addon';
  addon: number;
  exhaust: number;
  isEnabled: boolean;
};

export type TokenOptionCallback = {
  type: 'option/tokens';
  tokens: number;
};

export type SubscriptionCheckoutCallback = {
  type: 'subscription/checkout';
  clientSecret: string;
  clientSecretType:
    | 'nowpayments:invoice'
    | 'stripe:checkout'
    | 'stripe:payment'
    | 'stripe:invoice';
};

export type PaymentPeriodCallback = {
  type: 'payment/period';
  action: 'renew' | 'addon' | 'none';

  endsAt?: string;
  cost?: number;
  price?: number;
  unit?: number;
};

type AllCallbacks =
  | SubscriptionCheckoutCallback
  | PaymentPeriodCallback
  | AddonOptionCallback
  | TokenOptionCallback
  | RuleStatusCallback;

export type PlanRuleStatus =
  // Rule is just created and need to be implicitly run
  | 'draft'
  // Is waiting for external conditions met to be activated
  | 'providing'
  | 'waiting'
  // Is waiting for internal conditions met to be activated
  | 'queued'
  // Rule is active and usable
  | 'active'
  // When rule conditions isn't met now, but rule still usable
  | 'staled'
  | 'freezed'
  // Is waiting for external conditions met to be deactivated
  | 'disposing'
  // Rule is deactivated sequentially
  | 'deactivated'
  // Rule is deactivated by error
  | 'failed'
  // Rule is deactivated before activation
  | 'exiting'
  | 'exited';

export enum proudctEnum {
  daily_addon = 'daily_addon',
  subscription_period = 'subscription_period',
  subscription_addon = 'subscription_addon',
  payg_addon = 'payg_addon',
  bonus_addon = 'bonus_addon',
}
