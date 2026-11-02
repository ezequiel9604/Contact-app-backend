import { Module } from '@nestjs/common';
import { ContactsModule } from './modules/contacts/contacts.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
    }),
    MongooseModule.forRoot(
      new ConfigService().get<string>('DATABASE_URL') ?? '',
    ),
    ContactsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
