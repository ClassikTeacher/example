import { Injectable } from '@nestjs/common';
import { GatewayApi } from './gateway.api';
import { BackendApi } from './backend.api';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ApiService {
  public readonly gatewayApi: GatewayApi;
  public readonly backendApi: BackendApi;

  constructor(protected readonly configService: ConfigService) {
    this.gatewayApi = new GatewayApi(configService);
    this.backendApi = new BackendApi(configService);
  }
}
