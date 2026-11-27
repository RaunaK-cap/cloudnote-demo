export function Tag({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "good" | "accent" | "dark";
}) {
  const tones = {
    neutral: "border-line-2 bg-card text-ink-2",
    good: "border-good/25 bg-good/8 text-good",
    accent: "border-accent/25 bg-accent/8 text-accent",
    dark: "border-ink bg-ink text-paper",
  };
  return (
    <span className={`inline-flex h-5 items-center gap-1.5 rounded-[4px] border px-1.5 text-[10.5px] ${tones[tone]}`}>
      {children}
    </span>
  );
}
