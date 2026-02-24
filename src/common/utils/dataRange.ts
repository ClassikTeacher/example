import { DateRange } from '@modules/analytics/types/analytics.types';
//get date range on 2 weeks for analytics
export const getDefaultDataRange = (): DateRange => {
  const time_start = new Date(
    Date.now() - 14 * 24 * 60 * 60 * 1000,
  ).toISOString();
  const time_end = new Date(Date.now()).toISOString();
  return { time_start, time_end };
};
