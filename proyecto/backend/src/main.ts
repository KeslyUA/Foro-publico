import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import session from 'express-session';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5174',
    methods: 'GET,POST,PUT,DELETE',
    credentials: true,
  });
  app.use(
    session({
      secret: 'mi_clave_super_secreta', 
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: false, 
        maxAge: 1000 * 60 * 60, // 1 hora xd
      },
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
