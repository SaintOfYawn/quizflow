import type { User } from "../types/auth"

export const authService = {
  login(email: string, role: User["role"]): User {
    return {
      id: crypto.randomUUID(),
      name: email.split("@")[0],
      email,
      role,
    }
  },
}
