export type Plan = "starter" | "pro" | "enterprise";
export type Role = "owner" | "admin" | "marketer" | "analyst" | "viewer";

export interface User {
  id: string;
  name: string;
  email: string;
}

/** Satu akun bisnis beserta paket dan role user ini di bisnis tersebut (Membership). */
export interface Business {
  id: string;
  name: string;
  industry: string;
  plan: Plan;
  role: Role;
}
