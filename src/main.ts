import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { envs } from './modules/config'; 

async function bootstrap() {
  const logger = new Logger('Main');
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api'); 

  //Pipes Globales de Validación
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, 
      forbidNonWhitelisted: true, 
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Habilitar CORS, Necesario para que el en otro puerto pueda hacer peticiones
  app.enableCors();

  // Configuración de Swagger
  const config = new DocumentBuilder()
    .setTitle('Task Management API')
    .setDescription('API para la gestión de tareas y usuarios')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document); 

  // Iniciar servidor usando variables de entorno
  await app.listen(envs.port);
  logger.log(`App running on port ${envs.port}`);
  logger.log(`Swagger documentation available at ${await app.getUrl()}/docs`);
}
bootstrap();