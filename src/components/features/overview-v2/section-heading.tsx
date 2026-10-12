import type { Icon } from "@tabler/icons-react";

/** Judul section Overview: ikon brand 24px + judul 20px; `aside` tampil di kanan (mis. waktu sinkron). */
export function SectionHeading({
  id,
  icon: Icon,
  title,
  aside,
}: {
  id: string;
  icon: Icon;
  title: string;
  aside?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
      <h2 id={id} className="flex items-center gap-2 text-xl font-semibold">
        <Icon className="size-6 shrink-0 text-brand" aria-hidden />
        {title}
      </h2>
      {aside}
    </div>
  );
}
