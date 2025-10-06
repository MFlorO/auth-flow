import { UserRole } from "./role";

export interface User {
  id: string;
  email: string;
  password: string;
  role: UserRole
}
