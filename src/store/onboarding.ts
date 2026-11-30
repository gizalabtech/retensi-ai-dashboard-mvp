"use client";

import { useEffect } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { EMPTY_ONBOARDING, type OnboardingData } from "@/data/onboarding";
import { isStepValid, SETUP_STEPS, STEP_ROUTES, type SetupStepKey } from "@/lib/setup-steps";
import { useDataSourceStore, useHydrateDataSource } from "./data-source";

interface OnboardingState extends OnboardingData {
  /** Langkah yang sudah dikirim lewat tombol Next. */
  submitted: SetupStepKey[];
  update: (patch: Partial<OnboardingData>) => void;
  submit: (step: SetupStepKey) => void;
}

/** Jawaban disimpan di browser supaya bisa dilanjutkan; BE menggantinya dengan API. */
export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      ...EMPTY_ONBOARDING,
      submitted: [],
      update: (patch) => set(patch),
      submit: (step) =>
        set((s) => (s.submitted.includes(step) ? s : { submitted: [...s.submitted, step] })),
    }),
    { name: "retensi-onboarding", skipHydration: true },
  ),
);

/**
 * Status langkah berdasarkan kondisi nyata. Sebuah langkah dianggap selesai hanya jika sudah
 * dikirim dan isinya masih lengkap, jadi tidak ada centang yang muncul sendiri.
 */
export function useSetupProgress() {
  useHydrateDataSource();
  useEffect(() => {
    void useOnboardingStore.persist.rehydrate();
  }, []);
  const state = useOnboardingStore();
  const hasDataSource = useDataSourceStore((s) => s.connectedPos.length > 0 || s.files.length > 0);

  const completed = SETUP_STEPS.filter(
    (step) => state.submitted.includes(step) && isStepValid(step, state, hasDataSource),
  );
  const nextStep = SETUP_STEPS.find((step) => !completed.includes(step));

  return {
    completed,
    /** Tujuan pintu masuk: langkah pertama yang belum selesai, atau Connect your data. */
    resumeHref: STEP_ROUTES[nextStep ?? "connectData"],
    isFinished: completed.length === SETUP_STEPS.length,
  };
}
