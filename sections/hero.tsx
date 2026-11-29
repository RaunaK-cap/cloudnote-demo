import { Arrow, ButtonLink } from "@/components/button";
import { Frame } from "@/components/frame";
import { Tag } from "@/components/tag";

export function Hero() {
  return (
    <Frame className="overflow-hidden">
      <div className="px-4 pt-16 pb-12 text-center sm:px-6 sm:pt-24">
        <div className="mb-6 flex justify-center">
          <Tag>
            <span className="size-1.5 rounded-full bg-good" /> Now with offline sync
          </Tag>
        </div>
        <h1 className="mx-auto max-w-3xl text-4xl font-medium tracking-[-0.035em] text-balance sm:text-6xl">
          Notes your whole team <span className="text-ink-3">can think in.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-ink-2">
          CloudNote is a fast, offline-first notebook with real-time editing, backlinks and search that
          finds things before you finish typing.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <ButtonLink href="#pricing" event="hero_start_click">
            Start free <Arrow />
          </ButtonLink>
          <ButtonLink href="#product" variant="light" event="hero_demo_click">
            See how it works
          </ButtonLink>
        </div>
        <p className="mt-4 text-[11px] text-ink-3">Free forever for personal use · No card required</p>
      </div>

      <div className="grid-bg relative border-t border-line px-4 pt-10 pb-0 sm:px-10 sm:pt-14">
        <AppPreview />
      </div>
    </Frame>
  );
}

const notes = [
  { title: "Q3 launch plan", meta: "Edited 2m ago", active: true },
  { title: "Interview notes — design", meta: "Yesterday" },
  { title: "Pricing research", meta: "Mon" },
  { title: "Weekly sync", meta: "Mon" },
  { title: "Reading list", meta: "Aug 28" },
];

// A small, static picture of the app built from HTML.
function AppPreview() {
  return (
    <div className="relative mx-auto max-w-4xl">
      <FloatingChip className="top-10 -left-2 hidden sm:flex" dot="bg-good">
        Synced · 2s ago
      </FloatingChip>
      <FloatingChip className="top-28 -right-3 hidden sm:flex" dot="bg-accent">
        Maya is editing
      </FloatingChip>

      <div className="overflow-hidden rounded-t-[10px] border border-b-0 border-line-2 bg-card shadow-[0_1px_0_var(--color-line),0_24px_48px_-24px_rgb(0_0_0/0.18)]">
        <div className="flex h-8 items-center gap-1.5 border-b border-line px-3">
          <span className="size-2 rounded-full bg-line-2" />
          <span className="size-2 rounded-full bg-line-2" />
          <span className="size-2 rounded-full bg-line-2" />
          <span className="ml-3 text-[10.5px] text-ink-3">Team space / Launch</span>
        </div>

        <div className="grid grid-cols-1 text-left sm:grid-cols-[200px_1fr]">
          <aside className="hidden border-r border-line p-2 sm:block">
            <div className="mb-2 flex h-7 items-center justify-between rounded-[5px] border border-line px-2 text-[10.5px] text-ink-3">
              Search <span className="rounded-[3px] border border-line px-1">⌘K</span>
            </div>
            {notes.map((note) => (
              <div
                key={note.title}
                className={`rounded-[5px] px-2 py-1.5 ${note.active ? "bg-paper" : ""}`}
              >
                <p className="truncate text-[11.5px]">{note.title}</p>
                <p className="text-[10px] text-ink-3">{note.meta}</p>
              </div>
            ))}
          </aside>

          <div className="p-5 sm:p-7">
            <div className="mb-3 flex flex-wrap gap-1.5">
              <Tag tone="accent">#launch</Tag>
              <Tag>3 backlinks</Tag>
            </div>
            <h3 className="text-xl font-medium tracking-tight">Q3 launch plan</h3>
            <p className="mt-3 max-w-lg text-[12px] text-ink-2">
              Ship offline sync to all plans by Sep 30. Beta feedback is in{" "}
              <span className="border-b border-dashed border-accent text-accent">[[Beta survey]]</span>.
            </p>
            <ul className="mt-4 space-y-2 text-[12px]">
              <Todo done>Freeze the sync protocol</Todo>
              <Todo done>Migrate 2.1M notes to the new format</Todo>
              <Todo>Write the changelog</Todo>
            </ul>
            <div className="mt-5 rounded-[6px] border border-line bg-paper p-3 text-[11.5px] text-ink-2">
              <span className="mr-1.5 text-ink">Summary</span>2 of 3 tasks done. Blocked on the changelog
              draft from Maya.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Todo({ children, done = false }: { children: React.ReactNode; done?: boolean }) {
  return (
    <li className="flex items-center gap-2">
      <span
        className={`grid size-3.5 place-items-center rounded-[3px] border ${done ? "border-ink bg-ink text-paper" : "border-line-2"}`}
      >
        {done && (
          <svg viewBox="0 0 10 10" className="size-2.5">
            <path d="M2 5.2 4.2 7.4 8 3" fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        )}
      </span>
      <span className={done ? "text-ink-3 line-through" : ""}>{children}</span>
    </li>
  );
}

function FloatingChip({ children, className, dot }: { children: React.ReactNode; className: string; dot: string }) {
  return (
    <div
      className={`absolute z-10 items-center gap-2 rounded-full border border-line-2 bg-card px-3 py-1.5 text-[11px] shadow-sm ${className}`}
    >
      <span className={`size-1.5 rounded-full ${dot}`} />
      {children}
    </div>
  );
}
