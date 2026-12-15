import type { ReactNode } from "react";

// Vertical timeline: date | rail (icon dot + connector) | content.
// Inspired by shadcn-timeline's layout, built natively (no extra dependencies).
// Mobile: rail on the left, date above the card. md+: date sits in its own column.

export type TimelineEntry = {
  id: string;
  date: string;
  icon: ReactNode;
  /** The role you're in right now: highlighted dot and a glowing connector. */
  current?: boolean;
  children: ReactNode;
};

export default function Timeline({ entries, label }: { entries: TimelineEntry[]; label: string }) {
  return (
    <ol aria-label={label} className="relative">
      {entries.map((e, i) => {
        const last = i === entries.length - 1;
        return (
          <li
            key={e.id}
            aria-current={e.current ? "step" : undefined}
            className="grid grid-cols-[2.5rem_1fr] gap-x-4 md:grid-cols-[9rem_2.5rem_1fr] md:gap-x-6"
          >
            {/* Date (own column on md+, above the card on mobile) */}
            <p className="col-start-2 row-start-1 pb-2 font-mono text-small text-fg-muted md:col-start-1 md:pb-0 md:pt-2 md:text-right">
              {e.date}
              {e.current && <span className="ml-2 rounded-full border border-brand/30 bg-brand/10 px-2 py-0.5 text-label text-brand-text md:hidden">Now</span>}
            </p>

            {/* Rail */}
            <div className="relative col-start-1 row-span-2 row-start-1 flex flex-col items-center md:col-start-2">
              <span
                aria-hidden="true"
                className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border text-lg ${
                  e.current
                    ? "timeline-pulse border-brand bg-brand text-on-brand ring-4 ring-brand/20"
                    : "border-line bg-card text-brand-text"
                }`}
              >
                {e.icon}
              </span>
              {!last && (
                <span
                  aria-hidden="true"
                  className={`w-px flex-1 ${e.current ? "bg-gradient-to-b from-brand/70 to-line" : "bg-line"}`}
                />
              )}
            </div>

            {/* Content */}
            <div className="col-start-2 row-start-2 pb-10 md:col-start-3 md:row-start-1 md:pb-12">
              <div className="rounded-2xl border border-line bg-gradient-to-br from-card/80 to-card/40 p-5 transition-colors hover:border-brand/50 sm:p-6">
                {e.children}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
