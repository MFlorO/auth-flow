import { IUserRepository } from "../domain/ports/IUserRepository";
import { IRefreshTokenRepository } from "../domain/ports/IRefreshTokenRepository";
import { UserRole } from "../domain/role";
import { loginUseCase } from "../use-cases/login.usecase";
import { registerUseCase } from "../use-cases/register.usecase";
import { refreshTokenUseCase } from "../use-cases/refreshToken.usecase";
import { resetPasswordUseCase } from "../use-cases/resetPassword.usecase";

export class AuthService {
  constructor(
    private userRepo: IUserRepository,
    private refreshTokenRepo: IRefreshTokenRepository
  ) {}

  async register(email: string, password: string, role: UserRole = UserRole.USER) {
    return registerUseCase(this.userRepo, email, password, role);
  }

  async login(email: string, password: string) {
    return loginUseCase(this.userRepo, email, password);
  }

  async refreshToken(token: string) {
    return refreshTokenUseCase(this.userRepo, this.refreshTokenRepo, token);
  }

  async resetPassword(userId: string, newPassword: string) {
    return resetPasswordUseCase(this.userRepo, userId, newPassword);
  }
}
