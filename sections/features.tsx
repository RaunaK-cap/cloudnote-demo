import { DotMatrix } from "@/components/dot-matrix";
import { Eyebrow, Frame, Title } from "@/components/frame";
import { Tag } from "@/components/tag";
import { TypingSearch } from "@/components/typing-search";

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
      <Device label="Laptop" offline />
      <div className="flex flex-col items-center gap-1.5 text-[10px] text-ink-3">
        <span>3 edits queued</span>
        {/* Three packets travel along the wire, one after another. */}
        <div className="relative h-2 w-[88px] border-b border-dashed border-ink-3/60">
          {[0, 0.8, 1.6].map((delay) => (
            <span
              key={delay}
              className="anim-travel absolute -bottom-[3px] left-0 size-[5px] rounded-full bg-accent"
              style={{ animationDelay: `${delay}s` }}
            />
          ))}
        </div>
        <span>merged on reconnect</span>
      </div>
      <Device label="Phone" />
    </div>
  );
}

function Device({ label, offline = false }: { label: string; offline?: boolean }) {
  return (
    <div className="w-28 rounded-[8px] border border-line-2 bg-card p-2.5 shadow-sm sm:w-36">
      <div className="mb-2 flex items-center justify-between text-[10px] text-ink-3">
        {label}
        <span className={`size-1.5 rounded-full ${offline ? "anim-sync-status" : "bg-good"}`} />
      </div>
      <div className="space-y-1.5">
        <div className="h-1.5 w-full rounded-full bg-line" />
        {/* On the phone, new lines arrive as the edits sync. */}
        <div className={`h-1.5 w-4/5 rounded-full ${offline ? "bg-line" : "anim-fill bg-accent/40"}`} />
        <div
          className={`h-1.5 w-3/5 rounded-full ${offline ? "bg-line" : "anim-fill bg-accent/40"}`}
          style={{ animationDelay: "0.3s" }}
        />
        <div className="hatch h-4 rounded-[4px] border border-line" />
      </div>
    </div>
  );
}

function SearchIllustration() {
  return (
    <div className="flex h-full items-center justify-center px-6">
      <TypingSearch />
    </div>
  );
}

const graphNodes = [
  { x: 50, y: 50, r: 7 },
  { x: 20, y: 25, r: 4 },
  { x: 82, y: 22, r: 4 },
  { x: 18, y: 78, r: 4 },
  { x: 80, y: 76, r: 5 },
  { x: 50, y: 12, r: 3 },
];

function GraphIllustration() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full p-6 text-ink" aria-hidden>
      {/* Each link draws itself, a little after the previous one. */}
      {graphNodes.slice(1).map((node, i) => (
        <line
          key={i}
          x1={50}
          y1={50}
          x2={node.x}
          y2={node.y}
          stroke="var(--color-line-2)"
          strokeWidth="0.6"
          className="anim-draw"
          style={{ animationDelay: `${i * 0.25}s` }}
        />
      ))}
      {graphNodes.map((node, i) => (
        <circle
          key={i}
          cx={node.x}
          cy={node.y}
          r={node.r}
          fill={i === 0 ? "currentColor" : "var(--color-card)"}
          stroke="currentColor"
          strokeWidth="0.6"
          className={i === 0 ? "" : "anim-breathe"}
          style={{ animationDelay: `${i * 0.4}s` }}
        />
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
        <div className="h-2 w-11/12 rounded-full bg-line">
          <div className="anim-grow h-2 rounded-full bg-accent/30" />
        </div>
        <div className="h-2 w-2/3 rounded-full bg-line" />
        <div className="h-2 w-4/5 rounded-full bg-line" />
      </div>
      <Cursor className="anim-wander-a top-12 left-[62%]" name="Maya" color="bg-accent" />
      <Cursor className="anim-wander-b top-24 left-[16%]" name="Sam" color="bg-good" />
    </div>
  );
}

function Cursor({ className, name, color }: { className: string; name: string; color: string }) {
  return (
    <div className={`absolute ${className}`}>
      <div className={`h-4 w-px ${color}`} />
      <span className={`absolute top-3 left-0 rounded-[3px] px-1.5 text-[10px] whitespace-nowrap text-white ${color}`}>
        {name}
      </span>
    </div>
  );
}

function LockIllustration() {
  return (
    <div className="relative flex h-full items-center justify-center">
      <DotMatrix cols={30} rows={22} seed={4} animated className="absolute inset-0 h-full w-full text-ink-3/60" />
      <div className="anim-float relative grid size-14 place-items-center rounded-[10px] border border-line-2 bg-card shadow-sm">
        <svg viewBox="0 0 20 20" className="size-5 overflow-visible" aria-hidden>
          <rect x="4" y="9" width="12" height="8" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <path
            d="M7 9V6.5a3 3 0 0 1 6 0V9"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            className="anim-shackle"
          />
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
          <div
            key={i}
            className="anim-fade-line h-1.5 rounded-full bg-line-2"
            style={{ width: `${width}%`, animationDelay: `${i * 0.12}s` }}
          />
        ))}
      </div>
      <div className="hidden items-center px-4 text-[11px] text-ink-3 sm:flex">47 lines → 3</div>
      <div className="anim-summary flex flex-col justify-center gap-2 p-6">
        <Tag tone="good">Summary</Tag>
        <p className="text-[12px]">Ship offline sync Sep 30. Changelog is the only blocker.</p>
        <p className="text-[11px] text-ink-3">Owners: Maya (changelog), Sam (release)</p>
      </div>
    </div>
  );
}
