import * as util from 'util';

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { enableCors } from './bootstrap/cors';
import cookieParser from 'cookie-parser';
import { useSwagger } from './bootstrap/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const port = process.env.PORT;
  const host = process.env.HOST;
  enableCors(app);
  useSwagger(app);
  app.use(cookieParser());
  await app.listen(port, host);
}

bootstrap().catch((e) => {
  console.error(`Bootstrap failed:\n${util.inspect(e)}`);
  process.exit(1);
});
