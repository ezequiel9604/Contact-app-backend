import { Users } from '../../users/schemas/users.schema';
import { Request } from 'express';

export interface JwtPayload {
  sub: string;
  email: string;
  // Set by JwtService when signing
  jti?: string;
  iat?: number;
  exp?: number;
}

export interface AuthResponse {
  accessToken: string;
  user: Users;
}

export interface AuthenticatedRequest extends Request {
  user: JwtPayload;
}
