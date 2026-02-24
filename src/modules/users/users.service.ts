import { Injectable } from '@nestjs/common';
import { ReposService } from '../repos/repos.service';
import { UserDataBackendDto, UsersDataBackendDto } from './dto/user.dto';
import { ApiService } from '../api/api.service';
import { ApikeyDto } from './dto/api-key.dto';
import { ActionsMap } from './types/action.types';
import { Cron, CronExpression } from '@nestjs/schedule';
import {
  AddTokensType,
  CancelSubscription,
  proudctEnum,
} from './types/plan.types';
import { AddTokensDto, CancelSubscriptionsDto } from './dto/plan.dto';
import { AnalyticsService } from '../analytics/analytics.service';
import { getDefaultDataRange } from 'src/common/utils/dataRange';

@Injectable()
export class UsersService {
  constructor(
    private _reposService: ReposService,
    private _apiService: ApiService,
    private _analyticsService: AnalyticsService,
  ) {}

  async getUsersData() {
    const res = await this._reposService.allUsersRepo.getKey('all');
    if (!res) {
      const backResponse = await this.getAllUsers();
      return backResponse;
    } else {
      return res;
    }
  }

  async getUserData(id: number) {
    const usersData = await this._reposService.allUsersRepo.getKey('all');
    const dataRange = getDefaultDataRange();
    const userEvents = await this._analyticsService.getAnalyticsById(
      id,
      dataRange.time_start,
      dataRange.time_end,
    );
    const data: UserDataBackendDto = {
      user: usersData.users.find((user) => user.id == id),
      billing: usersData.billing[id],
      plan: usersData.plans[id],
      userEvents: userEvents,
    };

    return data;
  }

  async getAllUsers() {
    const userData: UsersDataBackendDto = await this.requestUsersData();
    await this.cachedUsers(userData);
    return userData;
  }

  async cachedUsers(payload: UsersDataBackendDto) {
    await this._reposService.allUsersRepo.setKey('all', payload);
  }

  async apiKeyAction(payload: ApikeyDto, employee_id: string) {
    const res = await this._apiService.gatewayApi.send(
      'PUT',
      `/api-keys/${payload.key_id}/action`,
      {
        email: payload.email,
        user_id: payload.user_id,
        action: payload.action,
      },
    );

    await this._reposService.actionRepo.saveAction({
      action: ActionsMap[payload.action],
      action_data: JSON.parse(JSON.stringify(payload)),
      employee_id: employee_id,
      user_id: payload.user_id,
    });
    await this.getAllUsers();
    return res;
  }

  async cancelSubscription(
    payload: CancelSubscriptionsDto,
    employee_id: string,
  ) {
    const body: CancelSubscription = {
      key: 'plnr_developer-040224',
      email: payload.email,
      user_id: String(payload.user_id),
    };

    const res = await this._apiService.backendApi.send(
      'post',
      '/v1/billing/user/plan/assign',
      body,
    );

    await this._reposService.actionRepo.saveAction({
      action: ActionsMap.cancelSub,
      action_data: JSON.parse(JSON.stringify(payload)),
      employee_id: employee_id,
      user_id: payload.user_id,
    });
    await this.getAllUsers();

    return res;
  }

  async addTokens(payload: AddTokensDto, employee_id: string) {
    const body: AddTokensType = {
      email: payload.email,
      key: 'plnr_addon-040224',
      user_id: String(payload.user_id),
      payment: {
        type: 'none',
        customer: payload.email,
      },
      resource: {
        tokens: payload.tokens,
        exhaust: 10000,
        overdraft: 100000,
        product: proudctEnum['bonus_addon'],
      },
    };

    const res = await this._apiService.backendApi.send(
      'post',
      '/v1/billing/user/plan/assign',
      body,
    );

    await this._reposService.actionRepo.saveAction({
      action: ActionsMap.addTokens,
      action_data: JSON.parse(JSON.stringify(body)),
      employee_id: employee_id,
      user_id: payload.user_id,
    });

    await this.getAllUsers();
    return res;
  }

  private async requestUsersData(): Promise<UsersDataBackendDto> {
    return this._apiService.backendApi.send('get', '/v1/billing/users/data');
  }

  //request and cache data every minute, since the volume of data is large, and updating the data once a minute is enough
  @Cron(CronExpression.EVERY_MINUTE)
  async cronRequestData() {
    await this.getAllUsers();
  }
}
