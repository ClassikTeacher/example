import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { UsersService } from './users.service';
import { UserDataBackendDto } from './dto/user.dto';
import { ApikeyDto } from './dto/api-key.dto';
import { TokenPayload } from '../auth/types/auth.type';
import { UserTokenPayload } from 'src/common/decorators/user-token-payload';
import { AddTokensDto, CancelSubscriptionsDto } from './dto/plan.dto';

@Controller('/users')
@UseGuards(AuthGuard)
export class UsersController {
  constructor(private _usersService: UsersService) {}

  @Get('/request')
  async requestData() {
    return this._usersService.getAllUsers();
  }

  @Put('/api-key/action')
  async apiKeyAction(
    @Body() body: ApikeyDto,
    @UserTokenPayload() employee: TokenPayload,
  ) {
    return this._usersService.apiKeyAction(body, employee.userId);
  }

  @Post('/cancel-sub')
  async cancelSubscription(
    @Body() body: CancelSubscriptionsDto,
    @UserTokenPayload() employee: TokenPayload,
  ) {
    return this._usersService.cancelSubscription(body, employee.userId);
  }

  @Post('/add-tokens')
  async addTokens(
    @Body() body: AddTokensDto,
    @UserTokenPayload() employee: TokenPayload,
  ) {
    return this._usersService.addTokens(body, employee.userId);
  }

  @Get('/data')
  async getUsersData() {
    return this._usersService.getUsersData();
  }
  @Get('/data/:id')
  async getUserData(@Param('id') id: number): Promise<UserDataBackendDto> {
    return this._usersService.getUserData(id);
  }
}
