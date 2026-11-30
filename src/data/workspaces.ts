import type { Business, User } from "./types";

/**
 * Lapisan data workspace. Saat ini mock; ganti implementasinya dengan API
 * nyata tanpa menyentuh komponen.
 */
export interface WorkspaceRepository {
  getUser(): User;
  listBusinesses(): Business[];
}

const user: User = {
  id: "u_1",
  name: "Raka Pratama",
  email: "raka@optiknusantara.co.id",
};

const businesses: Business[] = [
  {
    id: "b_optik",
    name: "Lakupandai",
    industry: "Financial services agent",
    plan: "enterprise",
    role: "admin",
  },
  {
    id: "b_glow",
    name: "Glow Beauty Clinic",
    industry: "Klinik kecantikan",
    plan: "starter",
    role: "admin",
  },
  {
    id: "b_senja",
    name: "Kopi Senja Group",
    industry: "F&B ritel",
    plan: "enterprise",
    role: "marketer",
  },
];

export const workspaceRepository: WorkspaceRepository = {
  getUser: () => user,
  listBusinesses: () => businesses,
};
