import { Injectable } from '@nestjs/common';
import { Role } from '@prisma/postgres/index';
import { PostgresService } from 'src/modules/postgres/postgres.service';
import {
  ParamsEmployee,
  PatchParamsEmployee,
  PutEmployee,
} from '../employee/types/employee.type';

@Injectable()
export class EmployeeRepo {
  constructor(private _postgresRepo: PostgresService) {}

  async findEmployee(email: string) {
    return this._postgresRepo.employees.findUnique({
      where: {
        email: email,
      },
    });
  }

  async findAllEmployee() {
    return this._postgresRepo.employees.findMany();
  }

  async createEmployee(email: string, hashPassword: string, role: Role) {
    return this._postgresRepo.employees.create({
      data: {
        email: email,
        password: hashPassword,
        role: role,
      },
    });
  }

  findEmployeeByParams(param: ParamsEmployee, value: string) {
    return this._postgresRepo.employees.findFirst({
      where: {
        [param]: value,
      },
    });
  }

  async deleteEmployee(id: string) {
    return this._postgresRepo.employees.delete({
      where: {
        id: id,
      },
    });
  }

  async updateAllDataEmployee(
    id: string,
    data: PutEmployee,
    password: string | undefined,
  ) {
    return this._postgresRepo.employees.update({
      where: {
        id,
      },
      data: {
        email: data.email,
        role: data.role,
        ...(password && { password: password }),
      },
    });
  }

  async updateEmployee(id: string, field: PatchParamsEmployee, value: string) {
    return this._postgresRepo.employees.update({
      where: {
        id,
      },
      data: {
        [field]: value,
      },
    });
  }
}
