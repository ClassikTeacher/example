import { Reflector } from '@nestjs/core';
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Observable } from 'rxjs';
import { Request } from 'express';

const SECRET_TOKEN_KEY = 'auth-secret-token';

export const EXCLUDE_AUTH_TOKEN_GUARD = Symbol('excludeGuard');

@Injectable()
export class AuthTokenGuard implements CanActivate {
  constructor(
    private configService: ConfigService,
    private reflector: Reflector,
  ) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const excludeGuard = this.reflector.getAllAndOverride(
      EXCLUDE_AUTH_TOKEN_GUARD,
      [context.getHandler(), context.getClass()],
    );

    if (excludeGuard) {
      return true;
    }

    const request: Request = context.switchToHttp().getRequest();

    const secretToken = request.headers[SECRET_TOKEN_KEY];

    return secretToken === this.configService.get('SECRET_AUTH_KEY');
  }
}
