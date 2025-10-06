import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import { PrismaUserRepository } from "../infra/prismaUserRepository";
import { PrismaRefreshTokenRepository } from "../infra/prismaRefreshTokenRepository";

const authService = new AuthService(
  new PrismaUserRepository(),
  new PrismaRefreshTokenRepository()
);

export const authController = {
  register: async (req: Request, res: Response) => {
    try {
      const { email, password, role } = req.body;
      const user = await authService.register(email, password, role);
      res.status(201).json(user);
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  },

  login: async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      const result = await authService.login(email, password);
      res.json(result);
    } catch (err: any) {
      res.status(401).json({ message: err.message });
    }
  },

  refreshToken: async (req: Request, res: Response) => {
    try {
      const { refreshToken } = req.body;
      const tokens = await authService.refreshToken(refreshToken);
      res.json(tokens);
    } catch (err: any) {
      res.status(401).json({ message: err.message });
    }
  },

  resetPassword: async (req: Request, res: Response) => {
    try {
      const { userId, newPassword } = req.body;
      const user = await authService.resetPassword(userId, newPassword);
      res.json(user);
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  },
};
