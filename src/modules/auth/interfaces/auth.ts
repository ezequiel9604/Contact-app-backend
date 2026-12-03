import { Users } from '../../users/schemas/users.schema';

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
