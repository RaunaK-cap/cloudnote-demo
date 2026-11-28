"use client";

// Pricing is where FlagPilot runs its experiments.
// - Every plan button sends the "checkout_click" event to Flagsmith (the experiment metric).
// - To test a change, read a flag with useExperiment("<flag>", "control") and show the variant.

import { useState, useEffect } from "react";
import { Arrow, Button } from "@/components/button";
import { Eyebrow, Frame, Title } from "@/components/frame";
import { Tag } from "@/components/tag";
import { track, useExperiment } from "@/lib/flagsmith";
import { paidSignup, checkoutClick } from "@/lib/analytics";

type Billing = "monthly" | "yearly";

type Plan = {
  name: string;
  description: string;
  monthly: number;
  yearly: number; // price per month when paid yearly
  unit: string;
  cta: string;
  featured?: boolean;
  features: string[];
};

const plans: Plan[] = [
  {
    name: "Personal",
    description: "For your own notes and ideas.",
    monthly: 0,
    yearly: 0,
    unit: "forever",
    cta: "Start free",
    features: ["Unlimited notes", "Offline sync on 2 devices", "Backlinks and ⌘K search", "End-to-end encryption"],
  },
  {
    name: "Pro",
    description: "For people who live in their notes.",
    monthly: 8,
    yearly: 6,
    unit: "per month",
    cta: "Get Pro",
    featured: true,
    features: [
      "Everything in Personal",
      "Unlimited devices",
      "AI summaries, 500 / month",
      "Version history, 1 year",
      "Publish notes to the web",
    ],
  },
  {
    name: "Team",
    description: "For teams that write together.",
    monthly: 14,
    yearly: 11,
    unit: "per user / month",
    cta: "Start a team",
    features: [
      "Everything in Pro",
      "Shared spaces and permissions",
      "Live cursors and comments",
      "Unlimited AI summaries",
      "SSO and audit log",
    ],
  },
];

export function Pricing() {
  const [billing, setBilling] = useState<Billing>("monthly");

  // useExperiment returns the flag value once Flagsmith is ready.
  // We react to changes so the page updates after the flag arrives.
  const flag = useExperiment("pricing_yearly_toggle", "off");
  const showYearlyBanner = flag === "on";

  useEffect(() => {
    if (showYearlyBanner) setBilling("yearly");
    else setBilling("monthly");
  }, [showYearlyBanner]);

  return (
    <Frame id="pricing">
      <div className="flex flex-col items-start justify-between gap-6 border-b border-line px-4 py-14 sm:px-8 md:flex-row md:items-end">
        <div>
          <Eyebrow>Pricing</Eyebrow>
          <Title lead="Simple pricing." rest="Start free, upgrade when it clicks." className="max-w-xl" />
        </div>
        <BillingToggle billing={billing} onChange={setBilling} />
      </div>

      {/* Feature: yearly pricing banner shown only when the experiment flag is 'on' */}
      {showYearlyBanner ? (
        <div className="bg-ink/5 border-b border-line px-4 py-6 sm:px-8">
          <div className="mx-auto max-w-3xl flex flex-col items-center gap-4 text-center">
            <div className="text-sm font-medium">Limited time offer</div>
            <h3 className="text-xl font-semibold">Save with annual billing</h3>
            <p className="text-sm text-ink-3">Switch to the annual plan and save 25% compared to monthly.</p>
            <div>
              <Button onClick={() => paidSignup()} variant="dark">
                Switch to annual plan
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-3">
        {plans.map((plan) => (
          <PlanCard key={plan.name} plan={plan} billing={billing} />
        ))}
      </div>

      <p className="border-t border-line px-4 py-4 text-center text-[11px] text-ink-3 sm:px-8">
        Prices in USD. Cancel anytime. Students and non-profits get Pro free —{" "}
        <a href="#" className="underline underline-offset-2">ask us</a>.
      </p>
    </Frame>
  );
}

function BillingToggle({ billing, onChange }: { billing: Billing; onChange: (billing: Billing) => void }) {
  const options: { value: Billing; label: string }[] = [
    { value: "monthly", label: "Monthly" },
    { value: "yearly", label: "Yearly" },
  ];
  return (
    <div className="flex items-center gap-3">
      <div role="radiogroup" aria-label="Billing period" className="flex rounded-[7px] border border-line-2 bg-card p-0.5">
        {options.map((option) => (
          <button
            key={option.value}
            role="radio"
            aria-checked={billing === option.value}
            onClick={() => onChange(option.value)}
            className={`h-7 rounded-[5px] px-3 text-[11.5px] transition-colors ${
              billing === option.value ? "bg-ink text-paper" : "text-ink-2 hover:text-ink"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
      <Tag tone="good">Save 25% yearly</Tag>
    </div>
  );
}

function PlanCard({ plan, billing }: { plan: Plan; billing: Billing }) {
  const price = billing === "yearly" ? plan.yearly : plan.monthly;
  const dark = plan.featured;

  function checkout() {
    checkoutClick(plan.name.toLowerCase());
  }

  return (
    <div
      className={`relative flex flex-col border-b border-line p-6 sm:p-8 md:border-r md:border-b-0 md:last:border-r-0 ${
        dark ? "bg-ink text-paper" : ""
      }`}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-[13px] font-medium">{plan.name}</h3>
        {dark && <Tag tone="accent">Most popular</Tag>}
      </div>
      <p className={`mt-1 text-[12px] ${dark ? "text-paper/60" : "text-ink-3"}`}>{plan.description}</p>

      {/* The price tag */}
      <div className="mt-8 flex items-end gap-2">
        <span className="text-[15px] leading-none">$</span>
        <span className="text-5xl leading-[0.8] font-medium tracking-tight tabular">{price}</span>
        <div className={`pb-0.5 text-[11px] leading-tight ${dark ? "text-paper/60" : "text-ink-3"}`}>
          {plan.unit}
          {billing === "yearly" && plan.monthly > 0 && (
            <div>
              <span className="line-through">${plan.monthly}</span> billed yearly
            </div>
          )}
        </div>
      </div>

      <Button
        onClick={checkout}
        variant={dark ? "light" : "dark"}
        className={`mt-8 w-full ${dark ? "border-transparent" : ""}`}
      >
        {plan.cta} <Arrow />
      </Button>

      <ul className={`mt-8 space-y-2.5 border-t pt-6 text-[12px] ${dark ? "border-paper/15" : "border-line"}`}>
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-2.5">
            <span className={`mt-[7px] size-1 shrink-0 ${dark ? "bg-paper" : "bg-ink"}`} />
            <span className={dark ? "text-paper/85" : "text-ink-2"}>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
