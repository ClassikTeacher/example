import { v4 as uuid } from 'uuid';

export const generateRefreshToken = () => {
  return uuid() as string;
};
