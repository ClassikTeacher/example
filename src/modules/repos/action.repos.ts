import { Injectable } from '@nestjs/common';
import { PostgresService } from '../postgres/postgres.service';
import { CreateAction } from '../users/types/action.types';

@Injectable()
export class ActionRepo {
  constructor(private _postgresRepo: PostgresService) {}

  async saveAction(data: CreateAction) {
    return this._postgresRepo.employeeActions.create({
      data: {
        action: data.action,
        user_id: data.user_id,
        employee_id: data.employee_id,
        action_data: JSON.stringify(data.action_data),
      },
    });
  }
}
