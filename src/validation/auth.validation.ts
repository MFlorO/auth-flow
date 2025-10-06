import { z } from "zod";
import { UserRole } from "../domain/role";

export const registerSchema = z.object({
  email: z.string().email({ message: "Email inválido" }),
  password: z.string()
    .min(6, "La contraseña debe tener al menos 6 caracteres")
    .regex(/[A-Z]/, "Debe contener al menos una letra mayúscula")
    .regex(/[a-z]/, "Debe contener al menos una letra minúscula"),
  role: z.nativeEnum(UserRole).optional(),
});

export const loginSchema = z.object({
  email: z.string().email({ message: "Email inválido" }),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
});
