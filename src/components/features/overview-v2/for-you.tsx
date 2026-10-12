"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  IconBook,
  IconBrandWhatsapp,
  IconBulb,
  IconChartPie,
  IconChevronLeft,
  IconChevronRight,
  IconClock,
  IconCompass,
  IconHourglass,
  IconMail,
  IconSend,
  IconSparkles,
  IconUserPlus,
  IconUsers,
  type Icon,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { FOR_YOU_CARDS, FOR_YOU_DONE, type ForYouCard, type ForYouIcon } from "@/data/for-you";
import { Link } from "@/i18n/navigation";
import { can } from "@/lib/access";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/store/workspace";

const ICONS: Record<ForYouIcon, Icon> = {
  whatsapp: IconBrandWhatsapp,
  compass: IconCompass,
  hourglass: IconHourglass,
  users: IconUsers,
  book: IconBook,
  send: IconSend,
  sparkles: IconSparkles,
  clock: IconClock,
  mail: IconMail,
  userPlus: IconUserPlus,
  chartPie: IconChartPie,
  bulb: IconBulb,
};

/** Cahaya hijau tipis di pojok kiri atas kartu biasa. */
const GLOW =
  "radial-gradient(ellipse 223.7px 93.3px at -22.37px 28px, rgb(1 101 96 / 0.1), rgb(1 101 96 / 0))";

function Illustration({ card }: { card: ForYouCard }) {
  const Hero = ICONS[card.hero];
  const ChipA = ICONS[card.chips[0]];
  const ChipB = ICONS[card.chips[1]];
  const dark = card.highlight;
  const chip = cn(
    "absolute flex size-8 items-center justify-center rounded-[10px]",
    dark ? "bg-white/10 text-white/80" : "bg-muted text-brand-light",
  );

  return (
    <div aria-hidden className="pointer-events-none absolute -bottom-[15px] right-[6.33px] h-30 w-42.5">
      <div
        className={cn(
          "absolute top-2.5 left-[52px] flex size-22 items-center justify-center rounded-[20px] border shadow-[0_8px_24px_rgb(0_51_46/0.18)]",
          dark ? "border-white/35 bg-white/14 text-white" : "border-border bg-white text-brand",
        )}
      >
        <Hero className="size-11" stroke={1.5} />
      </div>
      <span className={cn(chip, "top-1 left-2")}>
        <ChipA className="size-4" />
      </span>
      <span className={cn(chip, "top-[62px] left-[138px]")}>
        <ChipB className="size-4" />
      </span>
    </div>
  );
}

function ForYouItem({ card }: { card: ForYouCard }) {
  const t = useTranslations("OverviewV2.forYou.cards");
  const dark = card.highlight;

  return (
    <li
      style={dark ? undefined : { backgroundImage: GLOW }}
      className={cn(
        "relative flex h-56 shrink-0 snap-start flex-col items-start gap-4 overflow-hidden rounded-2xl border p-5",
        "basis-full @2xl/main:basis-[calc((100%-12px)/2)] @4xl/main:basis-[calc((100%-24px)/3)]",
        dark
          ? "border-brand-dark bg-[linear-gradient(143deg,#0b3d3a_0%,var(--brand)_71%)] text-[#fefefe]"
          : "bg-card",
      )}
    >
      <p className="text-sm font-medium">{t(`${card.id}.text`)}</p>
      <Button
        asChild
        variant={dark ? "outline" : "brand"}
        className={cn(
          "h-6.5 rounded-md px-2 text-xs",
          dark && "border-white bg-white text-neutral-900 hover:bg-white/90 dark:bg-white dark:hover:bg-white/90",
        )}
      >
        <Link href={card.href}>{t(`${card.id}.cta`)}</Link>
      </Button>
      <Illustration card={card} />
    </li>
  );
}

const ARROW =
  "flex size-8 items-center justify-center rounded-full border bg-card outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40";

/**
 * "For you": kartu panduan produk untuk bisnis aktif (setup, fitur yang belum dicoba, edukasi).
 * Kartu muncul sesuai role dan kondisi bisnis, menghilang sendiri saat tugasnya selesai, dan
 * digulir lewat tombol panah (3 kartu per layar di area lebar, 2 sedang, 1 sempit).
 */
export function ForYou() {
  const t = useTranslations("OverviewV2.forYou");
  const { business, role, plan } = useWorkspace();
  const done = FOR_YOU_DONE[business.id] ?? [];
  const cards = FOR_YOU_CARDS.filter(
    (c) => !done.includes(c.id) && (!c.requires || can(role, plan, c.requires)),
  );

  const trackRef = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true });

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft <= 1,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
    });
  }, []);

  useEffect(() => {
    update();
    const el = trackRef.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update, cards.length]);

  if (cards.length === 0) return null;

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    el.scrollBy({ left: dir * (first.offsetWidth + 12), behavior: "smooth" });
  };

  return (
    <section aria-labelledby="for-you-title" className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <h2 id="for-you-title" className="text-xl font-semibold">
          {t("title")}
        </h2>
        <span className="rounded-full bg-brand px-2 py-0.5 text-2xs font-medium text-brand-foreground tabular-nums">
          {cards.length}
          <span className="sr-only"> {t("cardsCount")}</span>
        </span>
        <div className="ml-auto flex gap-2">
          <button type="button" aria-label={t("previous")} disabled={edge.start} onClick={() => scrollBy(-1)} className={ARROW}>
            <IconChevronLeft className="size-4" aria-hidden />
          </button>
          <button type="button" aria-label={t("next")} disabled={edge.end} onClick={() => scrollBy(1)} className={ARROW}>
            <IconChevronRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>
      <ul
        ref={trackRef}
        onScroll={update}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((c) => (
          <ForYouItem key={c.id} card={c} />
        ))}
      </ul>
    </section>
  );
}
