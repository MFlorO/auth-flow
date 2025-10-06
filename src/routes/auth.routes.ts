import { Router } from "express";
import { authController } from "../controller/auth.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { UserRole } from "../domain/role";
import { validateRequest } from "../middlewares/validateRequest";
import { loginSchema, registerSchema } from "../validation/auth.validation";

const router = Router();

router.post("/register", validateRequest(registerSchema), authController.register);
router.post("/login", validateRequest(loginSchema), authController.login);
router.post("/refresh-token", authController.refreshToken);
router.post("/reset-password", authMiddleware([UserRole.ADMIN, UserRole.USER]), authController.resetPassword);

export default router;
