import { prisma } from "../config/prisma";
import { IUserRepository } from "../domain/ports/IUserRepository";
import { User } from "../domain/user";

export class PrismaUserRepository implements IUserRepository {
  async create(user: Partial<User>) {
    return prisma.user.create({ data: user });
  }

  async findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  }

  async findById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  }

  async updatePassword(id: string, hashed: string) {
    return prisma.user.update({ where: { id }, data: { password: hashed } });
  }
}
