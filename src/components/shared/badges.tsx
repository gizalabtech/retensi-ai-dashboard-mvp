import { RFM_SEGMENTS, type RfmSegmentId } from "@/lib/rfm-segments";
import { cn } from "@/lib/utils";

export function SegmentBadge({ id }: { id: RfmSegmentId }) {
  const segment = RFM_SEGMENTS.find((s) => s.id === id)!;
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span
        className="rounded-md px-1.5 py-0.5 text-[0.6875rem] leading-4 font-bold text-white"
        style={{ backgroundColor: segment.color }}
      >
        {segment.code}
      </span>
      <span>{segment.name}</span>
    </span>
  );
}

const TONES = {
  neutral: "bg-muted text-foreground",
  warning: "bg-[#ffedd5] text-[#c2410c]",
  info: "bg-[#cffafe] text-[#0e7490]",
  teal: "bg-[#ccebe7] text-[#015b56]",
  success: "bg-[#dcfce7] text-[#15803d]",
  danger: "bg-[#fef2f2] text-[#b91c1c]",
} as const;

export type Tone = keyof typeof TONES;

export function Pill({ tone = "neutral", children }: { tone?: Tone; children: React.ReactNode }) {
  return (
    <span className={cn("inline-block rounded-full px-2.5 py-0.5 text-2xs font-medium whitespace-nowrap", TONES[tone])}>
      {children}
    </span>
  );
}
