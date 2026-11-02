import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import * as dns from 'dns';

// Set the DNS server to use for resolving hostnames
dns.setServers(['8.8.8.8']);

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();

  const configService = new ConfigService();

  app.setGlobalPrefix('api/v1');

  await app.listen(configService.get('PORT') ?? 3000);
}
bootstrap();
