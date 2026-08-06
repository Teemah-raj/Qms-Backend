import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);

   const config = new DocumentBuilder()
    .setTitle('Queue Management System')
    .setDescription('The QMS API description')
    .setVersion('1.0')
    .addTag('QMS')
    .addBearerAuth()
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  app.useGlobalPipes( 
    new ValidationPipe({ 
      transform: true, 
      whitelist: false, 
    }), 
  );

  app.enableCors({ origin: 'http://localhost:4200', // allow Angular dev server
   methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', credentials: true, 
  });

  await app.listen(process.env.PORT ?? 4000);
}
bootstrap();
