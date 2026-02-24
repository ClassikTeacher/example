/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosInstance, Method, AxiosRequestConfig } from 'axios';

@Injectable()
export class BackendApi {
  private readonly axios: AxiosInstance;

  constructor(private configService: ConfigService) {
    const baseURL = this.configService.getOrThrow('BACKEND_SERVICE_BASE_URL');
    const token = this.configService.getOrThrow('BACKEND_SERVICE_SECRET_TOKEN');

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
    params?: Record<string, any>,
  ): Promise<T> {
    const config: AxiosRequestConfig = {
      method,
      url,
      data: body,
      ...params,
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
