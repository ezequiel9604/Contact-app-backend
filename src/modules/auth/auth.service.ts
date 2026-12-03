import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { randomUUID, scryptSync, timingSafeEqual } from 'crypto';
import { RevokedToken } from './schemas/revoked-token.schema';
import { UsersService } from '../users/users.service';
import { Users } from '../users/schemas/users.schema';
import { CreateUserDto } from '../users/dto/user.dto';
import { LoginDto } from './dto/auth.dto';
import { JwtPayload, AuthResponse } from './interfaces/auth';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    @InjectModel(RevokedToken.name)
    private readonly revokedTokenModel: Model<RevokedToken>,
  ) {}

  async register(data: CreateUserDto): Promise<AuthResponse> {
    const user = await this.usersService.create(data);
    return this.buildAuthResponse(user);
  }

  async login({ email, password }: LoginDto): Promise<AuthResponse> {
    if (!email || !password) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const user = await this.usersService.findByEmail(email);
    if (!user || !this.verifyPassword(password, user.password)) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Re-fetch without the password field
    const safeUser = await this.usersService.findOne(user._id);
    return this.buildAuthResponse(safeUser);
  }

  async profile(userId: string): Promise<Users> {
    return this.usersService.findOne(userId);
  }

  async logout({ jti, exp }: JwtPayload): Promise<void> {
    if (!jti || !exp) {
      throw new UnauthorizedException('Invalid access token');
    }

    // Upsert so logging out twice with the same token is harmless
    await this.revokedTokenModel
      .updateOne(
        { _id: jti },
        { $setOnInsert: { expiresAt: new Date(exp * 1000) } },
        { upsert: true },
      )
      .exec();
  }

  async isTokenRevoked(jti: string): Promise<boolean> {
    return (await this.revokedTokenModel.exists({ _id: jti })) !== null;
  }

  private async buildAuthResponse(user: Users): Promise<AuthResponse> {
    const payload: JwtPayload = {
      sub: user._id,
      email: user.email,
    };
    const accessToken = await this.jwtService.signAsync(payload, {
      jwtid: randomUUID(),
    });
    return { accessToken, user };
  }

  private verifyPassword(password: string, stored: string): boolean {
    const [salt, hash] = stored.split(':');
    if (!salt || !hash) return false;

    const storedHash = Buffer.from(hash, 'hex');
    const candidate = scryptSync(password, salt, storedHash.length);
    return (
      candidate.length === storedHash.length &&
      timingSafeEqual(candidate, storedHash)
    );
  }
}
