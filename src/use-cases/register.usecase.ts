import { IUserRepository } from "../domain/ports/IUserRepository";
import { hashPassword } from "../utils/password";
import { UserRole } from "../domain/role";

export async function registerUseCase(userRepo: IUserRepository, email: string, password: string, role: UserRole = UserRole.USER) {
  const exists = await userRepo.findByEmail(email);
  if (exists) throw new Error("Usuario ya existe");

  const hashed = await hashPassword(password);
  return userRepo.create({ email, password: hashed, role });
}
