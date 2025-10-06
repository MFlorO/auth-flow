import { prisma } from "../config/prisma";
import { IRefreshTokenRepository } from "../domain/ports/IRefreshTokenRepository";


export class PrismaRefreshTokenRepository implements IRefreshTokenRepository {
  async create(userId: string, token: string, expiresAt: Date) {
    await prisma.refreshToken.create({ data: { userId, token, expiresAt } });
  }

  async find(token: string) {
    return prisma.refreshToken.findUnique({ where: { token } });
  }

  async revoke(token: string) {
    await prisma.refreshToken.updateMany({ where: { token }, data: { revoked: true } });
  }

  async revokeAll(userId: string) {
    await prisma.refreshToken.updateMany({ where: { userId, revoked: false }, data: { revoked: true } });
  }
}
