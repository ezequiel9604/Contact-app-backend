import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthResponse } from './interfaces/auth';
import type { AuthenticatedRequest } from './interfaces/auth';
import { AuthGuard } from './auth.guard';
import { LoginDto } from './dto/auth.dto';
import { CreateUserDto } from '../users/dto/user.dto';
import { Users } from '../users/schemas/users.schema';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @HttpCode(201)
  async register(@Body() body: CreateUserDto): Promise<AuthResponse> {
    return await this.authService.register(body);
  }

  @Post('login')
  @HttpCode(200)
  async login(@Body() body: LoginDto): Promise<AuthResponse> {
    return await this.authService.login(body);
  }

  @Get('profile')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  async profile(@Req() req: AuthenticatedRequest): Promise<Users> {
    return await this.authService.profile(req.user.sub);
  }

  @Post('logout')
  @HttpCode(204)
  @UseGuards(AuthGuard)
  async logout(@Req() req: AuthenticatedRequest): Promise<void> {
    await this.authService.logout(req.user);
  }
}
