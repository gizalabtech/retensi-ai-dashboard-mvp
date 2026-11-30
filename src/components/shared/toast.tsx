"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { IconCircleCheck, IconX } from "@tabler/icons-react";
import { create } from "zustand";

const useToastStore = create<{ message: string | null; key: number }>(() => ({ message: null, key: 0 }));

export const toast = (message: string) => useToastStore.setState((s) => ({ message, key: s.key + 1 }));
const dismiss = () => useToastStore.setState({ message: null });

/** Satu toast di kanan bawah; dipasang sekali di layout supaya bertahan saat pindah halaman. */
export function Toaster() {
  const t = useTranslations("Common");
  const { message, key } = useToastStore();
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(dismiss, 6000);
    return () => clearTimeout(timer);
  }, [message, key]);

  return (
    <div role="status" aria-live="polite" className="fixed right-4 bottom-4 z-60 max-w-[calc(100%-2rem)]">
      {message && (
        <div className="flex items-center gap-3 rounded-xl border bg-popover py-3 pr-3 pl-4 text-xs shadow-lg">
          <IconCircleCheck className="size-4.5 shrink-0 text-[#15803d]" aria-hidden />
          <span>{message}</span>
          <button type="button" onClick={dismiss} aria-label={t("dismiss")} className="rounded-sm p-0.5 hover:bg-muted">
            <IconX className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}
