// Every section sits inside the same centred frame: hairline left/right borders,
// a hairline on top, and small "+" marks on the two top corners.

export function Frame({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className="border-t border-line">
      <div className={`relative mx-auto max-w-6xl border-x border-line ${className}`}>
        <Plus className="-top-[5px] -left-[5px]" />
        <Plus className="-top-[5px] -right-[5px]" />
        {children}
      </div>
    </section>
  );
}

function Plus({ className }: { className: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 9 9"
      className={`pointer-events-none absolute z-10 size-[9px] text-ink-3 ${className}`}
    >
      <path d="M4.5 0v9M0 4.5h9" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

// Small uppercase label above a section title.
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 inline-flex items-center gap-2 text-[11px] tracking-[0.14em] text-ink-3 uppercase">
      <span className="size-1.5 bg-ink" />
      {children}
    </p>
  );
}

// Title with the second part in grey, e.g. <Title lead="Notes that think" rest="with your team." />
export function Title({ lead, rest, className = "" }: { lead: string; rest?: string; className?: string }) {
  return (
    <h2 className={`text-2xl font-medium tracking-tight text-balance sm:text-3xl ${className}`}>
      {lead} {rest && <span className="text-ink-3">{rest}</span>}
    </h2>
  );
}
