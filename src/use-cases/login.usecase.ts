import { IUserRepository } from "../domain/ports/IUserRepository";
import { comparePassword } from "../utils/password";
import { TokenService } from "../services/token.service";

export async function loginUseCase(userRepo: IUserRepository, email: string, password: string) {
  const user = await userRepo.findByEmail(email);
  if (!user) throw new Error("Usuario no encontrado");

  const valid = await comparePassword(password, user.password);
  if (!valid) throw new Error("Credenciales inválidas");

  return {
    user,
    accessToken: TokenService.generateAccessToken({ id: user.id, role: user.role }),
    refreshToken: TokenService.generateRefreshToken({ id: user.id, role: user.role }),
  };
}