import { Prisma } from '@generated/postgresql';

export interface CreateAction {
  user_id: number;
  action: string;
  action_data: Prisma.InputJsonValue;
  employee_id: string;
}

export const ActionsMap = {
  enable: 'activate API key',
  disable: 'diactivate API key',
  addTokens: 'add tokens',
  cancelSub: 'cancel subscription',
};
