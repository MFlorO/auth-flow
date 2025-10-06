import { IUserRepository } from "../domain/ports/IUserRepository";
import { IRefreshTokenRepository } from "../domain/ports/IRefreshTokenRepository";
import { TokenService } from "../services/token.service";

export async function refreshTokenUseCase(userRepo: IUserRepository, refreshRepo: IRefreshTokenRepository, refreshToken: string) {
  const decoded: any = TokenService.verifyRefreshToken(refreshToken);
  const user = await userRepo.findById(decoded.id);
  if (!user) throw new Error("Usuario no válido");

  return {
    accessToken: TokenService.generateAccessToken({ id: user.id, role: user.role }),
    refreshToken: TokenService.generateRefreshToken({ id: user.id, role: user.role }),
  };
}