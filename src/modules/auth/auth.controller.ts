import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignInDto } from './dtos/signIn.dto';
import { AuthTokenGuard } from 'src/common/guards/authToken.guard';
import { signInData } from './types/auth.type';
import { CreateEmployeeDto } from '../employee/types/employee.type';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('/sign-in')
  async singIn(@Body() body: SignInDto) {
    const res: signInData = await this.authService.singIn(body);
    return { token: res.accessToken, user: res.user };
  }

  @Post('/register-admin')
  @UseGuards(AuthTokenGuard)
  async registerAdmin(@Body() body: CreateEmployeeDto) {
    const res = await this.authService.registerAdmin(body);
    return res;
  }
}
