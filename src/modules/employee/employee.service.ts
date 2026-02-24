import {
  BadRequestException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Role } from '@prisma/postgres/index';
import {
  CreateEmployeeDto,
  ParamsEmployee,
  PatchEmployeeDto,
  PatchParamsEmployee,
  PutEmployeeDto,
} from './types/employee.type';
import { z } from 'zod';
import { generateHashPassword } from 'src/common/utils/passport';
import { TokenPayload } from '../auth/types/auth.type';
import { ReposService } from '../repos/repos.service';
import { serializeEmployees } from './utils/serialize';

@Injectable()
export class EmployeeService {
  constructor(private _reposService: ReposService) {}

  async getAllEmployees(role: Role) {
    if (role !== Role.ADMIN) {
      throw new ForbiddenException();
    }
    const allEmployees =
      await this._reposService.employeeRepo.findAllEmployee();
    const serializeEmployee = serializeEmployees(allEmployees);
    return serializeEmployee;
  }

  async getEmployeeByParams(role: Role, param: ParamsEmployee, value: string) {
    if (role !== Role.ADMIN) {
      throw new ForbiddenException();
    }
    if (
      (param === ParamsEmployee.id &&
        !z.string().uuid().safeParse(value).success) ||
      (param === ParamsEmployee.email &&
        !z.string().email().safeParse(value).success)
    ) {
      throw new BadRequestException('user not found');
    }

    const employee = await this._reposService.employeeRepo.findEmployeeByParams(
      param,
      value,
    );

    if (!employee) {
      throw new BadRequestException('user not found');
    }
    const { password, ...safeEmployee } = employee;
    return safeEmployee;
  }

  async createEmployee(data: CreateEmployeeDto, role: Role) {
    if (role !== Role.ADMIN) {
      throw new ForbiddenException();
    }
    const hashPassword = await generateHashPassword(data.password);

    const newUser = await this._reposService.employeeRepo.createEmployee(
      data.email,
      hashPassword,
      data.role,
    );

    return {
      email: newUser.email,
      role: newUser.role,
      id: newUser.id,
    };
  }

  async updateAllDataEmployee(data: PutEmployeeDto, id: string, role: Role) {
    if (role !== Role.ADMIN) {
      throw new ForbiddenException();
    }
    let hashPassword: string | undefined;
    if (data.password) {
      hashPassword = await generateHashPassword(data.password);
    }
    const updatedUser =
      await this._reposService.employeeRepo.updateAllDataEmployee(
        id,
        { email: data.email, role: data.role },
        hashPassword,
      );

    return {
      email: updatedUser.email,
      role: updatedUser.role,
      id: updatedUser.id,
    };
  }

  async updateEmployee(data: PatchEmployeeDto, id: string, role: Role) {
    if (role !== Role.ADMIN) {
      throw new ForbiddenException();
    }
    if (
      (data.field === PatchParamsEmployee.role &&
        !z.nativeEnum(Role).safeParse(data.value).success) ||
      (data.field === PatchParamsEmployee.email &&
        !z.string().email().safeParse(data.value).success)
    ) {
      throw new BadRequestException('invalid data');
    }

    if (data.field == PatchParamsEmployee.password) {
      const hashPassword = await generateHashPassword(data.value);
      data.value = hashPassword;
    }
    if (data.field == PatchParamsEmployee.role) {
      data.value = Role[data.value];
    }

    const updatedUser = await this._reposService.employeeRepo.updateEmployee(
      id,
      data.field,
      data.value,
    );

    return {
      email: updatedUser.email,
      role: updatedUser.role,
      id: updatedUser.id,
    };
  }

  async deleteEmployee(id: string, user: TokenPayload) {
    if (user.role !== Role.ADMIN) {
      throw new ForbiddenException();
    }
    if (user.userId === id) {
      throw new BadRequestException('user self-deletion');
    }

    const deletedUser =
      await this._reposService.employeeRepo.deleteEmployee(id);

    return deletedUser.email;
  }
}
