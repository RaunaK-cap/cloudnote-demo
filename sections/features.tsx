import { DotMatrix } from "@/components/dot-matrix";
import { Eyebrow, Frame, Title } from "@/components/frame";
import { Tag } from "@/components/tag";

export function Features() {
  return (
    <Frame id="product">
      <div className="border-b border-line px-4 py-14 sm:px-8">
        <Eyebrow>Product</Eyebrow>
        <Title lead="Everything a team notebook needs." rest="Nothing it doesn't." className="max-w-2xl" />
      </div>

      {/* Bento: 6 columns on desktop. Cells span 2, 3 or 4 columns. */}
      <div className="grid grid-cols-1 md:grid-cols-6">
        <Cell
          className="md:col-span-4"
          title="Offline first"
          text="Write on a plane. CloudNote merges every edit when you're back, with no conflict popups."
        >
          <SyncIllustration />
        </Cell>
        <Cell className="md:col-span-2" title="Search in 40ms" text="⌘K finds any note, block or person before you finish typing.">
          <SearchIllustration />
        </Cell>
        <Cell className="md:col-span-2" title="Backlinks" text="Type [[ to link notes. See every place an idea shows up.">
          <GraphIllustration />
        </Cell>
        <Cell className="md:col-span-2" title="Live together" text="See cursors, comments and changes as they happen.">
          <CursorsIllustration />
        </Cell>
        <Cell className="md:col-span-2" title="Private by default" text="End-to-end encryption on every plan. Your notes are yours.">
          <LockIllustration />
        </Cell>
        <Cell
          className="md:col-span-6"
          title="Summaries that stay short"
          text="One click turns a long meeting note into three lines and a list of owners."
          wide
        >
          <SummaryIllustration />
        </Cell>
      </div>
    </Frame>
  );
}

function Cell({
  title,
  text,
  children,
  className = "",
  wide = false,
}: {
  title: string;
  text: string;
  children: React.ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <div
      className={`group flex flex-col border-b border-line md:border-r md:[&:nth-child(2)]:border-r-0 md:[&:nth-child(5)]:border-r-0 md:last:border-r-0 ${className}`}
    >
      <div className={`relative overflow-hidden ${wide ? "h-44" : "h-52"} border-b border-line`}>{children}</div>
      <div className="p-5 sm:p-6">
        <h3 className="text-[13px] font-medium">{title}</h3>
        <p className="mt-1.5 max-w-md text-[12px] text-ink-2">{text}</p>
      </div>
    </div>
  );
}

function SyncIllustration() {
  return (
    <div className="grid-bg flex h-full items-center justify-center gap-4 px-6 sm:gap-10">
      <Device label="Laptop" status="offline" />
      <div className="flex flex-col items-center gap-1 text-[10px] text-ink-3">
        <span>3 edits queued</span>
        <div className="flex items-center gap-1">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="h-px w-2 bg-ink-3" />
          ))}
          <span>→</span>
        </div>
        <span>merged on reconnect</span>
      </div>
      <Device label="Phone" status="synced" />
    </div>
  );
}

function Device({ label, status }: { label: string; status: "offline" | "synced" }) {
  return (
    <div className="w-28 rounded-[8px] border border-line-2 bg-card p-2.5 shadow-sm sm:w-36">
      <div className="mb-2 flex items-center justify-between text-[10px] text-ink-3">
        {label}
        <span className={`size-1.5 rounded-full ${status === "synced" ? "bg-good" : "bg-line-2"}`} />
      </div>
      <div className="space-y-1.5">
        <div className="h-1.5 w-full rounded-full bg-line" />
        <div className="h-1.5 w-4/5 rounded-full bg-line" />
        <div className="hatch h-6 rounded-[4px] border border-line" />
      </div>
    </div>
  );
}

function SearchIllustration() {
  const results = ["Q3 launch plan", "Launch checklist", "Launch retro — 2024"];
  return (
    <div className="flex h-full items-center justify-center px-6">
      <div className="w-full max-w-[240px] rounded-[8px] border border-line-2 bg-card text-[11px] shadow-sm">
        <div className="flex items-center gap-2 border-b border-line px-3 py-2">
          <span className="text-ink-3">⌕</span> launch<span className="h-3.5 w-px animate-pulse bg-ink" />
          <span className="ml-auto text-[10px] text-ink-3 tabular">38ms</span>
        </div>
        {results.map((result, index) => (
          <div key={result} className={`px-3 py-1.5 ${index === 0 ? "bg-paper" : ""}`}>
            {result}
          </div>
        ))}
      </div>
    </div>
  );
}

function GraphIllustration() {
  const nodes = [
    { x: 50, y: 50, r: 7 },
    { x: 20, y: 25, r: 4 },
    { x: 82, y: 22, r: 4 },
    { x: 18, y: 78, r: 4 },
    { x: 80, y: 76, r: 5 },
    { x: 50, y: 12, r: 3 },
  ];
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full p-6 text-ink" aria-hidden>
      {nodes.slice(1).map((node, i) => (
        <line key={i} x1={50} y1={50} x2={node.x} y2={node.y} stroke="var(--color-line-2)" strokeWidth="0.6" />
      ))}
      {nodes.map((node, i) => (
        <circle key={i} cx={node.x} cy={node.y} r={node.r} fill={i === 0 ? "currentColor" : "var(--color-card)"} stroke="currentColor" strokeWidth="0.6" />
      ))}
    </svg>
  );
}

function CursorsIllustration() {
  return (
    <div className="relative h-full px-6 py-8">
      <div className="space-y-2.5">
        <div className="h-2 w-11/12 rounded-full bg-line" />
        <div className="h-2 w-3/4 rounded-full bg-line" />
        <div className="h-2 w-5/6 rounded-full bg-accent/25" />
        <div className="h-2 w-2/3 rounded-full bg-line" />
      </div>
      <Cursor className="top-14 left-[62%]" name="Maya" color="bg-accent" />
      <Cursor className="top-28 left-[22%]" name="Sam" color="bg-good" />
    </div>
  );
}

function Cursor({ className, name, color }: { className: string; name: string; color: string }) {
  return (
    <div className={`absolute ${className}`}>
      <div className={`h-4 w-px ${color}`} />
      <span className={`absolute top-3 left-0 rounded-[3px] px-1.5 text-[10px] text-white ${color}`}>{name}</span>
    </div>
  );
}

function LockIllustration() {
  return (
    <div className="relative flex h-full items-center justify-center">
      <DotMatrix cols={30} rows={22} seed={4} className="absolute inset-0 h-full w-full text-ink-3/60" />
      <div className="relative grid size-14 place-items-center rounded-[10px] border border-line-2 bg-card shadow-sm">
        <svg viewBox="0 0 20 20" className="size-5" aria-hidden>
          <rect x="4" y="9" width="12" height="8" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <path d="M7 9V6.5a3 3 0 0 1 6 0V9" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </div>
    </div>
  );
}

function SummaryIllustration() {
  return (
    <div className="grid h-full grid-cols-1 sm:grid-cols-[1fr_auto_1fr]">
      <div className="hidden space-y-2 p-6 sm:block">
        {[100, 92, 96, 70, 88, 94, 60, 85].map((width, i) => (
          <div key={i} className="h-1.5 rounded-full bg-line" style={{ width: `${width}%` }} />
        ))}
      </div>
      <div className="hidden items-center px-4 text-[11px] text-ink-3 sm:flex">47 lines → 3</div>
      <div className="flex flex-col justify-center gap-2 p-6">
        <Tag tone="good">Summary</Tag>
        <p className="text-[12px]">Ship offline sync Sep 30. Changelog is the only blocker.</p>
        <p className="text-[11px] text-ink-3">Owners: Maya (changelog), Sam (release)</p>
      </div>
    </div>
  );
}
