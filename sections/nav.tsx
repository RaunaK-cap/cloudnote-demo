import Link from "next/link";
import { Arrow, ButtonLink } from "@/components/button";

const links = [
  { href: "#product", label: "Product" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
  { href: "#", label: "Changelog" },
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-[13px] font-medium">
      <svg aria-hidden viewBox="0 0 16 16" className="size-4">
        <rect x="1" y="1" width="14" height="14" rx="3" fill="currentColor" />
        <path d="M5 5.5h6M5 8h6M5 10.5h3.5" stroke="var(--color-paper)" strokeWidth="1.3" />
      </svg>
      cloudnote
    </Link>
  );
}

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur">
      <div className="mx-auto flex h-12 max-w-6xl items-center gap-8 border-x border-line px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-6 text-[12px] text-ink-2 md:flex">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <ButtonLink href="#" variant="ghost" className="hidden sm:inline-flex">
            Log in
          </ButtonLink>
          <ButtonLink href="#pricing" className="h-8 px-3" event="nav_start_click">
            Start free <Arrow />
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}

export function Announcement() {
  return (
    <div className="bg-ink px-4 py-2 text-center text-[11px] text-paper/80">
      CloudNote 2.0 is here: offline sync for every plan.{" "}
      <a href="#" className="text-paper underline underline-offset-2">
        Read the changelog
      </a>
    </div>
  );
}
