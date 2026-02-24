import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { SignInDto } from './dtos/signIn.dto';
import { ConfigService } from '@nestjs/config';
import { useJwt } from 'src/common/utils/jwt';
import { TokenPayload } from './types/auth.type';
import { IEmployeeModel } from 'prisma/postgresql/types';
import {
  generateHashPassword,
  isValidPassword,
} from 'src/common/utils/passport';
import { CreateEmployeeDto } from '../employee/types/employee.type';
import { ReposService } from '../repos/repos.service';

@Injectable()
export class AuthService {
  constructor(
    private configService: ConfigService,
    private _reposService: ReposService,
  ) {}

  private jwtSecret = this.configService.getOrThrow<string>('JWT_SECRET');
  private accessTokenTtl = this.configService.getOrThrow<string>(
    'JWT_ACCESS_TOKEN_TTL',
  );

  async singIn(data: SignInDto) {
    const user = await this._reposService.employeeRepo.findEmployee(data.email);

    if (!user || !(await isValidPassword(data.password, user.password))) {
      throw new BadRequestException('Invalid email or password');
    }
    const jwtPayload: TokenPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };
    const accessToken = useJwt({
      jwtSecret: this.jwtSecret,
      accessTokenTtl: this.accessTokenTtl,
    }).sign(jwtPayload) as string;

    await this._reposService.authRepo.createSession(user.id);

    return {
      user: jwtPayload,
      accessToken,
    };
  }

  async registerAdmin(data: CreateEmployeeDto) {
    const user: IEmployeeModel | null =
      await this._reposService.employeeRepo.findEmployee(data.email);

    if (user) {
      throw new ConflictException('User already exists');
    }

    const hashPassword = await generateHashPassword(data.password);

    const newUser = await this._reposService.employeeRepo.createEmployee(
      data.email,
      hashPassword,
      'ADMIN',
    );

    return {
      email: newUser.email,
      role: newUser.role,
      id: newUser.id,
    };
  }
}
