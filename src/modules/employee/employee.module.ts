import { Module } from '@nestjs/common';
import { EmployeeController } from './employee.controller';
import { EmployeeService } from './employee.service';
import { AuthService } from '../auth/auth.service';
import { ReposModule } from '../repos/repos.module';

@Module({
  imports: [ReposModule],
  controllers: [EmployeeController],
  providers: [EmployeeService, AuthService],
  exports: [EmployeeService],
})
export class EmployeeModule {}
