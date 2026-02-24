import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { AnalyticsService } from './analytics.service';

@Controller('/analytics')
@UseGuards(AuthGuard)
export class AnalyticsController {
  constructor(private _analyticsService: AnalyticsService) {}
  @Get('/request')
  async requestData(
    @Query('time_start') time_start: string,
    @Query('time_end') time_end: string,
  ) {
    return this._analyticsService.getAllAnalytics(time_start, time_end);
  }

  @Get('/all')
  async getAnalytics(
    @Query('time_start') time_start: string,
    @Query('time_end') time_end: string,
  ) {
    return this._analyticsService.getAnalytics(time_start, time_end);
  }

  @Get('/playground-all')
  async getPlaygroundAnalytics(
    @Query('time_start') time_start: string,
    @Query('time_end') time_end: string,
  ) {
    return this._analyticsService.getPlaygroundAnalytics(time_start, time_end);
  }

  @Get('/byUser/:id')
  async getAnalyticsById(
    @Param('id') id: number,
    @Query('time_start') time_start: string,
    @Query('time_end') time_end: string,
  ) {
    return this._analyticsService.getAnalyticsById(id, time_start, time_end);
  }
}
