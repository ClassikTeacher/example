/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosInstance, Method, AxiosRequestConfig } from 'axios';

@Injectable()
export class GatewayApi {
  private readonly axios: AxiosInstance;

  constructor(private readonly configService: ConfigService) {
    const baseURL = this.configService.getOrThrow('GATEWAY_SERVICE_BASE_URL');
    const token = this.configService.getOrThrow('GATEWAY_SERVICE_SECRET_TOKEN');

    if (!baseURL || !token) {
      throw new InternalServerErrorException(
        'Configuration error: missing GATEWAY_SERVICE_BASE_URL',
      );
    }

    this.axios = axios.create({
      baseURL,
      headers: {
        'x-secret-token': token,
      },
    });
  }

  async send<T>(
    method: Method,
    url: string,
    body?: any,
    params?: Record<string, never>,
  ): Promise<T> {
    const config: AxiosRequestConfig = {
      method,
      url,
      params,
      data: body,
    };

    try {
      const response = await this.axios(config);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return,
      return response.data;
    } catch (err) {
      console.error({ err }, 'HTTP request failed');
      throw err;
    }
  }
}
