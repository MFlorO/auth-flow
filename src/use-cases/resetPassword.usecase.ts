import { IUserRepository } from "../domain/ports/IUserRepository";
import { hashPassword } from "../utils/password";

export async function resetPasswordUseCase(userRepo: IUserRepository, userId: string, newPassword: string) {
  const hashed = await hashPassword(newPassword);
  return userRepo.updatePassword(userId, hashed);
}