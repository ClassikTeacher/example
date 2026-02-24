import { Employees } from '@generated/postgresql';
import { SafeEmployee } from '../types/employee.type';

export const serializeEmployees = (payload: Employees[]): SafeEmployee[] => {
  return payload.map((item) => {
    const { password, ...safeEmployee } = item;
    return safeEmployee;
  });
};
