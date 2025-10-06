import { PrismaRefreshTokenRepository } from "../../infra/prismaRefreshTokenRepository";

export interface IRefreshTokenRepository {
  create(userId: string, token: string, expiresAt: Date): Promise<void>;
  find(token: string): Promise<PrismaRefreshTokenRepository | null>;
  revoke(token: string): Promise<void>;
  revokeAll(userId: string): Promise<void>;
}