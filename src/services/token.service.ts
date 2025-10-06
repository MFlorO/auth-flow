import jwt from "jsonwebtoken";
import { UserRole } from "../domain/role";
const { jwt } = require("../config/env.ts");


export class TokenService {
  static generateAccessToken(payload: { id: string; role: UserRole }) {
    return jwt.sign(payload, jwt.JWT_ACCESS_SECRET, { expiresIn: jwt.JWT_ACCESS_EXPIRES });
  }

  static generateRefreshToken(payload: { id: string; role: UserRole }) {
    return jwt.sign(payload, jwt.JWT_REFRESH_SECRET, { expiresIn: jwt.WT_REFRESH_EXPIRES });
  }

  static verifyAccessToken(token: string) {
    return jwt.verify(token, jwt.JWT_ACCESS_SECRET) as { id: string; role: UserRole };
  }

  static verifyRefreshToken(token: string) {
    return jwt.verify(token, jwt.JWT_REFRESH_SECRET) as { id: string; role: UserRole };
  }
}
