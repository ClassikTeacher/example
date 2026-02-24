import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { TokenPayload } from 'src/modules/auth/types/auth.type';
import { Request } from 'express';
import { ConfigService } from '@nestjs/config';
import { useJwt } from '../utils/jwt';

declare module 'express' {
  interface Request {
    isAuth(): boolean;
    user: TokenPayload | string | undefined;
  }
}

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}
  private jwtSecret = this.configService.getOrThrow<string>('JWT_SECRET');
  private accessTokenTtl = this.configService.getOrThrow<string>(
    'JWT_ACCESS_TOKEN_TTL',
  );

  canActivate(context: ExecutionContext) {
    const request: Request = context.switchToHttp().getRequest();
    const token: string | undefined = request.headers['token-auth'] as
      | string
      | undefined;
    const user = this._isAuthentificated(token) as TokenPayload;
    request.user = user;
    if (!user) {
      throw new UnauthorizedException();
    }

    return !!user;
  }

  private _isAuthentificated(
    accessToken: string | undefined,
  ): TokenPayload | string | undefined {
    if (!accessToken) {
      return undefined;
    }

    const authUser = useJwt({
      jwtSecret: this.jwtSecret,
      accessTokenTtl: this.accessTokenTtl,
    }).verify(accessToken);

    return authUser as TokenPayload | string | undefined;
  }
}
