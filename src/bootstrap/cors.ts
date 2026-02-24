import { INestApplication } from '@nestjs/common';

export const enableCors = (app: INestApplication) => {
  app.enableCors({
    origin: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    preflightContinue: false,
    credentials: true,
    allowedHeaders: 'Content-Type, Accept, Content-Disposition, token-auth',
  });
};
