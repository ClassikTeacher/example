import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ReposService } from '../repos/repos.service';
import { ApiService } from '../api/api.service';
import {
  EventSourceEnum,
  UserEventDto,
  UsersEventsDto,
} from './dto/analytics.dto';
import { Cron, CronExpression } from '@nestjs/schedule';
import { getDefaultDataRange } from 'src/common/utils/dataRange';

@Injectable()
export class AnalyticsService {
  constructor(
    private _configService: ConfigService,
    private _reposService: ReposService,
    private _apiService: ApiService,
  ) {}

  async getAllAnalytics(time_start: string, time_end: string) {
    const res = await this.requestAnalytics(time_start, time_end);
    await this.cachedRequest(res);
    return res;
  }

  async getAnalytics(time_start: string, time_end: string) {
    let cachedRes = await this._reposService.AnalyticsRepo.getKey('all');
    if (!cachedRes) {
      cachedRes = await this.getAllAnalytics(time_start, time_end);
    }
    const filteredEvents: UsersEventsDto = {};
    for (const key in cachedRes) {
      const userEvents = cachedRes[key];
      filteredEvents[key] = this.filterUserEventsByDate(
        userEvents,
        time_start,
        time_end,
      );
    }

    return filteredEvents;
  }

  async getPlaygroundAnalytics(time_start: string, time_end: string) {
    let cachedRes = await this._reposService.AnalyticsRepo.getKey('all');
    if (!cachedRes) {
      cachedRes = await this.getAllAnalytics(time_start, time_end);
    }
    const filteredEvents: UserEventDto[] = [];
    for (const key in cachedRes) {
      const userEvents = cachedRes[key];
      filteredEvents.push(
        ...this.filterUserEventsByDate(userEvents, time_start, time_end).filter(
          (event) => event.event_source === EventSourceEnum.playground,
        ),
      );
    }

    return filteredEvents;
  }

  async getAnalyticsById(id: number, time_start: string, time_end: string) {
    const defaultRange = getDefaultDataRange();
    if (defaultRange.time_start > time_start) {
      const data = await this.requestAnalyticsByUser(id, time_start, time_end);
      return data;
    }
    let cachedRes = await this._reposService.AnalyticsRepo.getKey('all');

    if (!cachedRes) {
      cachedRes = await this.getAllAnalytics(time_start, time_end);
    }
    const userEvents = cachedRes[id];
    const filteredEvents = this.filterUserEventsByDate(
      userEvents,
      time_start,
      time_end,
    );
    return filteredEvents;
  }
  //cache analytics requsets
  async cachedRequest(payload: UsersEventsDto) {
    await this._reposService.AnalyticsRepo.setKey('all', payload);
  }

  private filterUserEventsByDate(
    payload: UserEventDto[],
    time_start: string,
    time_end: string,
  ) {
    const startDate = new Date(time_start).getTime();
    const endDate = new Date(time_end).getTime();
    if (!payload) return [];
    return payload
      .filter((event) => {
        const eventDate = new Date(event.timestamp).getTime();
        return eventDate >= startDate && eventDate <= endDate;
      })
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
      )
      .slice(0, 500);
  }

  private async requestAnalyticsByUser(
    user_id: number,
    time_start: string,
    time_end: string,
  ): Promise<UserEventDto[]> {
    return this._apiService.backendApi.send(
      'GET',
      `/v1/analytics/by-params`,
      {},
      {
        params: {
          param: 'user_id',
          value: user_id,
          time_start,
          time_end,
        },
      },
    );
  }

  private async requestAnalytics(
    time_start: string,
    time_end: string,
  ): Promise<UsersEventsDto> {
    return this._apiService.backendApi.send(
      'GET',
      `/v1/analytics/by-period`,
      {},
      {
        params: {
          time_start,
          time_end,
        },
      },
    );
  }

  //request and cache data every minute, since the volume of data is large, and updating the data once a minute is enough
  @Cron(CronExpression.EVERY_MINUTE)
  async cronRequestData() {
    const dateRange = getDefaultDataRange();
    await this.getAllAnalytics(dateRange.time_start, dateRange.time_end);
  }
}
