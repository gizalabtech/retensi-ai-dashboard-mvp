"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { SegmentIdV2, SegmentStatV2 } from "@/data/overview-v2";
import { formatIDR, formatNumber, formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Jarak tooltip dari kursor (px), sama dengan tooltip chart shadcn/recharts. */
const OFFSET = 12;
/** Jeda sebelum tooltip hilang, supaya tidak berkedip saat kursor pindah antar segmen. */
const HIDE_DELAY = 80;

/**
 * Hover segmen pada chart: menyimpan segmen yang disorot dan menggerakkan tooltip mengikuti kursor.
 * Posisi ditulis langsung ke style elemen tooltip (tanpa re-render chart) dan dijaga tetap di dalam
 * `containerRef`; saat tooltip baru muncul posisinya langsung loncat, setelah itu bergeser halus.
 */
export function useSegmentHover() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<number | undefined>(undefined);
  const visibleRef = useRef(false);
  const [activeId, setActiveId] = useState<SegmentIdV2 | null>(null);
  /** Segmen terakhir yang ditampilkan; isi tooltip tetap ada selama animasi menghilang. */
  const [shownId, setShownId] = useState<SegmentIdV2 | null>(null);

  useEffect(() => () => window.clearTimeout(hideTimer.current), []);

  const place = useCallback((clientX: number, clientY: number, snap: boolean) => {
    const box = containerRef.current?.getBoundingClientRect();
    const tip = tooltipRef.current;
    if (!box || !tip) return;
    const x = clientX - box.left;
    const y = clientY - box.top;
    const left = x + OFFSET + tip.offsetWidth > box.width ? x - OFFSET - tip.offsetWidth : x + OFFSET;
    const top = y + OFFSET + tip.offsetHeight > box.height ? y - OFFSET - tip.offsetHeight : y + OFFSET;
    if (snap) {
      tip.style.transition = "opacity 150ms ease-out";
      tip.style.transform = `translate(${Math.max(0, left)}px, ${Math.max(0, top)}px)`;
      void tip.offsetWidth; // terapkan posisi awal sebelum transisi transform aktif lagi
      tip.style.transition = "";
    } else {
      tip.style.transform = `translate(${Math.max(0, left)}px, ${Math.max(0, top)}px)`;
    }
  }, []);

  const enter = useCallback(
    (id: SegmentIdV2, e: { clientX: number; clientY: number }) => {
      window.clearTimeout(hideTimer.current);
      const snap = !visibleRef.current;
      visibleRef.current = true;
      setActiveId(id);
      setShownId(id);
      // Tunggu isi tooltip ter-render supaya ukurannya benar saat diposisikan.
      requestAnimationFrame(() => place(e.clientX, e.clientY, snap));
    },
    [place],
  );

  const move = useCallback(
    (e: { clientX: number; clientY: number }) => {
      if (visibleRef.current) place(e.clientX, e.clientY, false);
    },
    [place],
  );

  const leave = useCallback(() => {
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => {
      visibleRef.current = false;
      setActiveId(null);
    }, HIDE_DELAY);
  }, []);

  return { containerRef, tooltipRef, activeId, shownId, enter, move, leave };
}

/**
 * Tooltip gelap segmen (donut maupun bar): nama, jumlah customer, porsi database, lalu Average trx dan
 * Sales contribution. Selalu ter-render setelah hover pertama; muncul/hilang dengan fade dan mengikuti kursor.
 */
export function SegmentTooltip({
  segment,
  open,
  tooltipRef,
}: {
  segment: SegmentStatV2 | undefined;
  open: boolean;
  tooltipRef: React.RefObject<HTMLDivElement | null>;
}) {
  const t = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";

  return (
    <div
      ref={tooltipRef}
      aria-hidden
      className={cn(
        "pointer-events-none absolute top-0 left-0 z-20 w-max min-w-45 rounded-lg bg-neutral-900/92 px-2.5 py-1.5 text-xs text-background shadow-xl backdrop-blur-[6px] will-change-transform",
        "transition-[transform,opacity,scale] duration-200 ease-out",
        open ? "scale-100 opacity-100" : "scale-95 opacity-0",
      )}
    >
      {segment && (
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col">
              <span className="font-semibold">{t(`segment.${segment.id}`)}</span>
              <span className="font-medium text-neutral-400 tabular-nums">{formatNumber(segment.customers, locale)}</span>
            </div>
            <span className="rounded-full bg-background/12 px-2 py-0.5 font-medium tabular-nums">
              {formatPercent(segment.share, locale, 0)}
            </span>
          </div>
          <div className="h-px bg-muted-foreground" />
          <dl className="flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2">
              <dt className="whitespace-nowrap text-neutral-400">{t("avgTrx")}</dt>
              <dd className="whitespace-nowrap font-medium tabular-nums">{formatIDR(segment.avgTrx, locale)}</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="whitespace-nowrap text-neutral-400">{t("salesContribution")}</dt>
              <dd className="whitespace-nowrap font-medium tabular-nums">{segment.salesContribution}%</dd>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
}
