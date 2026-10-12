"use client";

import { IconHelpFilled } from "@tabler/icons-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

/** Ikon bantuan (?) kecil di samping label; penjelasan metrik tampil sebagai tooltip. */
export function HelpHint({ text, className }: { text: string; className?: string }) {
  return (
    <Tooltip>
      <TooltipTrigger
        className={cn(
          "inline-flex size-3 items-center justify-center rounded-full text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className,
        )}
        aria-label={text}
      >
        <IconHelpFilled className="size-3" aria-hidden />
      </TooltipTrigger>
      <TooltipContent className="max-w-64">{text}</TooltipContent>
    </Tooltip>
  );
}
