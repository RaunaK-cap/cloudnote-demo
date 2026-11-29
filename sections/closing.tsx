import { Arrow, ButtonLink } from "@/components/button";
import { DotMatrix } from "@/components/dot-matrix";
import { Eyebrow, Frame, Title } from "@/components/frame";
import { Logo } from "./nav";

export function Testimonial() {
  return (
    <Frame>
      <div className="grid grid-cols-1 md:grid-cols-[1fr_280px]">
        <blockquote className="border-b border-line px-4 py-14 sm:px-8 md:border-r md:border-b-0">
          <p className="max-w-2xl text-xl leading-snug font-medium tracking-tight text-balance sm:text-2xl">
            “We moved 40 people off three different note apps in a week. The offline sync alone{" "}
            <span className="text-ink-3">ended our Monday ‘which version is right?’ meeting.”</span>
          </p>
          <footer className="mt-6 flex items-center gap-3 text-[12px]">
            <span className="grid size-8 place-items-center rounded-full bg-ink text-[11px] text-paper">RK</span>
            <div>
              <p>Riya Kapoor</p>
              <p className="text-ink-3">Head of Product, Meridian (demo)</p>
            </div>
          </footer>
        </blockquote>
        <div className="flex flex-col justify-center gap-1 p-8">
          <p className="text-4xl font-medium tracking-tight tabular">3 → 1</p>
          <p className="text-[12px] text-ink-3">note apps after switching</p>
        </div>
      </div>
    </Frame>
  );
}

const faqs = [
  {
    q: "Does it really work offline?",
    a: "Yes. Every note is stored on your device first. Edits made offline are merged automatically when you reconnect.",
  },
  {
    q: "Can I import from other apps?",
    a: "Markdown, Notion and Evernote exports import in one step, links and images included.",
  },
  {
    q: "Who can read my notes?",
    a: "Only you and the people you share with. Notes are end-to-end encrypted on every plan.",
  },
  {
    q: "What happens if I stop paying?",
    a: "You keep every note and drop to the Personal plan. Nothing is deleted.",
  },
];

export function Faq() {
  return (
    <Frame id="faq">
      <div className="grid grid-cols-1 md:grid-cols-[320px_1fr]">
        <div className="border-b border-line px-4 py-14 sm:px-8 md:border-r md:border-b-0">
          <Eyebrow>FAQ</Eyebrow>
          <Title lead="Questions," rest="answered." />
        </div>
        <div>
          {faqs.map((item) => (
            <details key={item.q} className="group border-b border-line last:border-b-0">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-5 text-[13px] sm:px-8">
                {item.q}
                <span className="text-ink-3 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-xl px-4 pb-5 text-[12px] text-ink-2 sm:px-8">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function Cta() {
  return (
    <Frame>
      <div className="relative overflow-hidden bg-ink px-4 py-20 text-center text-paper sm:px-8">
        <DotMatrix cols={90} rows={26} seed={2} className="absolute inset-x-0 bottom-0 w-full text-paper/25" />
        <div className="relative">
          <Title lead="Your notes, everywhere." rest="Even offline." className="mx-auto max-w-lg [&_span]:text-paper/50" />
          <div className="mt-8 flex justify-center gap-2">
            <ButtonLink href="#pricing" variant="light" className="border-transparent" event="closing_start_click">
              Start free <Arrow />
            </ButtonLink>
          </div>
        </div>
      </div>
    </Frame>
  );
}

const columns = [
  { title: "Product", links: ["Features", "Pricing", "Changelog", "Download"] },
  { title: "Company", links: ["About", "Careers", "Blog", "Contact"] },
  { title: "Resources", links: ["Docs", "Import guide", "Status", "Security"] },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 border-x border-line px-4 py-12 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-3 max-w-xs text-[11.5px] text-ink-3">
            A demo product for the FlagPilot × Flagsmith hackathon. Companies and quotes are made up.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <p className="mb-3 text-[11px] tracking-[0.12em] text-ink-3 uppercase">{column.title}</p>
            <ul className="space-y-2 text-[12px] text-ink-2">
              {column.links.map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-ink">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl justify-between border-x border-line px-4 py-4 text-[11px] text-ink-3 sm:px-8">
          <span>© 2026 CloudNote</span>
          <span>Made with feature flags</span>
        </div>
      </div>
    </footer>
  );
}
