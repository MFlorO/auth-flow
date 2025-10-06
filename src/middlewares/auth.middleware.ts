import { Request, Response, NextFunction } from "express";
import { TokenService } from "../services/token.service";
import { UserRole } from "../domain/role";

export function authMiddleware(roles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Token requerido" });

    try {
      const decoded = TokenService.verifyAccessToken(token);
      if (!roles.includes(decoded.role)) return res.status(403).json({ message: "No autorizado" });
      (req as any).user = decoded;
      next();
    } catch {
      res.status(401).json({ message: "Token inválido o expirado" });
    }
  };
}
