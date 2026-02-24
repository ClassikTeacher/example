import * as bcrypt from 'bcrypt';

export const generateHashPassword = async (
  password: string,
): Promise<string> => {
  const salt = 10;
  return await bcrypt.hash(password, salt);
};

export const isValidPassword = async (
  password: string,
  hashPassword: string,
): Promise<boolean> => {
  return await bcrypt.compare(password, hashPassword);
};
