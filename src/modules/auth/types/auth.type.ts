import { JwtPayload } from 'jsonwebtoken';
import { Role } from 'prisma/postgresql/types';

export type TokenPayload = JwtPayload & UserData;

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export interface signInData {
  accessToken: string;
  user: UserData;
}

export interface UserData {
  email: string;
  userId: string;
  role: Role;
}

export interface TypedCookies {
  [key: string]: string | undefined;
}
