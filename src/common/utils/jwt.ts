import * as jwt from 'jsonwebtoken';
import { JwtPayload } from 'jsonwebtoken';

export const useJwt = (params: {
  jwtSecret: string;
  accessTokenTtl: string;
}) => {
  return {
    verify(token: string): JwtPayload | string | undefined {
      try {
        return jwt.verify(token, params.jwtSecret);
      } catch {
        return undefined;
      }
    },

    decode(token: string): JwtPayload | string | undefined {
      try {
        return jwt.decode(token);
      } catch {
        return undefined;
      }
    },

    sign<P extends Record<string, unknown>>(payload: P) {
      return jwt.sign(payload, params.jwtSecret, {
        expiresIn: Number(params.accessTokenTtl),
      }) as unknown;
    },
  };
};
