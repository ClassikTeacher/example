import { Injectable } from '@nestjs/common';
import { PostgresService } from 'src/modules/postgres/postgres.service';

@Injectable()
export class AuthRepo {
  constructor(private _postgresRepo: PostgresService) {}

  async findSession(id: string) {
    return this._postgresRepo.employeeSessions.findUnique({
      where: {
        id: id,
      },
      include: {
        employee: true,
      },
    });
  }
  async createSession(id: string) {
    return this._postgresRepo.employeeSessions.create({
      data: {
        employee_id: id,
      },
    });
  }
}
