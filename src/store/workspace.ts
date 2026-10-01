"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Plan, Role } from "@/data/types";
import { workspaceRepository } from "@/data/workspaces";

interface WorkspaceState {
  activeBusinessId: string;
  /** Override untuk demo: ganti role/paket tanpa mengubah data bisnis. */
  demoRole: Role | null;
  demoPlan: Plan | null;
  setActiveBusiness: (id: string) => void;
  setDemoRole: (role: Role | null) => void;
  setDemoPlan: (plan: Plan | null) => void;
  resetDemo: () => void;
}

const businesses = workspaceRepository.listBusinesses();

export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    (set) => ({
      activeBusinessId: businesses[0].id,
      demoRole: null,
      demoPlan: null,
      // Ganti bisnis memuat ulang konteks: override demo dibuang.
      setActiveBusiness: (id) =>
        set({ activeBusinessId: id, demoRole: null, demoPlan: null }),
      setDemoRole: (demoRole) => set({ demoRole }),
      setDemoPlan: (demoPlan) => set({ demoPlan }),
      resetDemo: () => set({ demoRole: null, demoPlan: null }),
    }),
    { name: "retensi-workspace", skipHydration: true },
  ),
);

/** Bisnis aktif beserta role & paket efektif (setelah override demo). */
export function useWorkspace() {
  const { activeBusinessId, demoRole, demoPlan } = useWorkspaceStore();
  const business =
    businesses.find((b) => b.id === activeBusinessId) ?? businesses[0];
  return {
    user: workspaceRepository.getUser(),
    businesses,
    business,
    role: demoRole ?? business.role,
    plan: demoPlan ?? business.plan,
    isDemoOverride: demoRole !== null || demoPlan !== null,
  };
}
