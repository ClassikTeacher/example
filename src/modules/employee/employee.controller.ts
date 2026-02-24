import {
  Controller,
  UseGuards,
  Param,
  Get,
  Post,
  Query,
  Body,
  Delete,
  Patch,
} from '@nestjs/common';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { UserTokenPayload } from 'src/common/decorators/user-token-payload';
import { TokenPayload } from '../auth/types/auth.type';
import { EmployeeService } from './employee.service';
import {
  CreateEmployeeDto,
  ParamsEmployee,
  PatchEmployeeDto,
  PutEmployeeDto,
} from './types/employee.type';

@Controller('/employees')
@UseGuards(AuthGuard)
export class EmployeeController {
  constructor(private employeeService: EmployeeService) {}

  @Get('/all')
  getAllEmployees(@UserTokenPayload() user: TokenPayload) {
    return this.employeeService.getAllEmployees(user.role);
  }

  @Get('/by-email')
  getEmployeeByEmail(
    @UserTokenPayload() user: TokenPayload,
    @Query('email') email: string,
  ) {
    return this.employeeService.getEmployeeByParams(
      user.role,
      ParamsEmployee.email,
      email,
    );
  }

  @Get('/:id')
  getEmployeeById(
    @UserTokenPayload() user: TokenPayload,
    @Param('id') id: string,
  ) {
    return this.employeeService.getEmployeeByParams(
      user.role,
      ParamsEmployee.id,
      id,
    );
  }

  @Post('/create')
  createEmployee(
    @Body() body: CreateEmployeeDto,
    @UserTokenPayload() user: TokenPayload,
  ) {
    return this.employeeService.createEmployee(body, user.role);
  }

  @Patch('/update-role/:id')
  updateRoleEmployee(
    @Body() body: PatchEmployeeDto,
    @Param('id') id: string,
    @UserTokenPayload() user: TokenPayload,
  ) {
    return this.employeeService.updateEmployee(body, id, user.role);
  }

  @Patch('/update-email/:id')
  updateEmailEmployee(
    @Body() body: PatchEmployeeDto,
    @Param('id') id: string,
    @UserTokenPayload() user: TokenPayload,
  ) {
    return this.employeeService.updateEmployee(body, id, user.role);
  }
  @Patch('/update-email/:id')
  updatePasswordEmployee(
    @Body() body: PatchEmployeeDto,
    @Param('id') id: string,
    @UserTokenPayload() user: TokenPayload,
  ) {
    return this.employeeService.updateEmployee(body, id, user.role);
  }

  @Patch('/:id')
  updateEmployee(
    @Body() body: PutEmployeeDto,
    @Param('id') id: string,
    @UserTokenPayload() user: TokenPayload,
  ) {
    return this.employeeService.updateAllDataEmployee(body, id, user.role);
  }

  @Delete('/:id')
  deleteEmployee(
    @Param('id') id: string,
    @UserTokenPayload() user: TokenPayload,
  ) {
    return this.employeeService.deleteEmployee(id, user);
  }
}
