export interface UserEventDto {
  id: string;
  event_name: string;
  user_email: string;
  user_id: number | string;
  event_source: EventSourceEnum;
  event_data: Record<string | number, unknown>;
  timestamp: string;
}
export interface UsersEventsDto {
  [user_id: string]: UserEventDto[];
}

export enum EventSourceEnum {
  billing = 'billing',
  api = 'api',
  playground = 'playground',
  app = 'app',
  survey = 'survey',
}
