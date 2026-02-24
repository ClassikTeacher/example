import {
  createParamDecorator,
  ExecutionContext,
  InternalServerErrorException,
} from '@nestjs/common';
import { TokenPayload } from 'src/modules/auth/types/auth.type';
import { Request } from 'express';

export const UserTokenPayload = createParamDecorator(
  (_: unknown, ctx: ExecutionContext): TokenPayload => {
    const request = ctx.switchToHttp().getRequest<Request>();

    if (!request.user) {
      throw new InternalServerErrorException('user data is not attached');
    }
    return request.user as TokenPayload;
  },
);
