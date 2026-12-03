import { Module } from '@nestjs/common';
import { ContactsModule } from './modules/contacts/contacts.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
    }),
    MongooseModule.forRoot(
      new ConfigService().get<string>('DATABASE_URL') ?? '',
    ),
    UsersModule,
    AuthModule,
    ContactsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
