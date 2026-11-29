"use client";

import Link from "next/link";
import { track } from "@/lib/flagsmith";

type Variant = "dark" | "light" | "ghost";

const styles: Record<Variant, string> = {
  dark: "bg-ink text-paper hover:bg-ink/85",
  light: "bg-card text-ink border border-line-2 hover:border-ink-3",
  ghost: "text-ink-2 hover:text-ink",
};

const base =
  "inline-flex h-9 items-center justify-center gap-2 rounded-[6px] px-4 text-[12px] font-medium transition-colors";

// `event`: sent to Flagsmith on click, so experiments can measure this button.
export function ButtonLink({
  href,
  variant = "dark",
  children,
  className = "",
  event,
}: {
  href: string;
  variant?: Variant;
  children: React.ReactNode;
  className?: string;
  event?: string;
}) {
  return (
    <Link
      href={href}
      onClick={event ? () => track(event) : undefined}
      className={`${base} ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function Button({
  variant = "dark",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button {...props} className={`${base} ${styles[variant]} ${className}`} />;
}

// Little square arrow used inside buttons.
export function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 12 12" className="size-3">
      <path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}
