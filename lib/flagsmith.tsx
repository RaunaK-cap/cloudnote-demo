"use client";

// Flagsmith setup for the whole site.
// - Every visitor gets a stable anonymous id (stored in localStorage) so they always see the same variant.
// - useExperiment(flag) reads a flag AND records that the visitor saw it (an "exposure").
// - track(event) records a conversion. Events sent today:
//   checkout_click (pricing plans), hero_start_click, hero_demo_click, nav_start_click, closing_start_click.
// Without NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_KEY the site still works and everyone sees control.

import flagsmith from "@flagsmith/flagsmith";
import { createContext, useContext, useEffect, useState } from "react";

const ENVIRONMENT_KEY = process.env.NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_KEY;
const API_URL = process.env.NEXT_PUBLIC_FLAGSMITH_API_URL; // only when self-hosting

const ReadyContext = createContext(false);

function visitorId(): string {
  const key = "cloudnote.visitor";
  try {
    const existing = localStorage.getItem(key);
    if (existing) return existing;
    const id = `visitor-${crypto.randomUUID()}`;
    localStorage.setItem(key, id);
    return id;
  } catch {
    return `visitor-${crypto.randomUUID()}`; // storage blocked: one id per page load
  }
}

export function FlagsmithProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ENVIRONMENT_KEY) return;
    flagsmith
      .init({
        environmentID: ENVIRONMENT_KEY,
        api: API_URL,
        identity: visitorId(),
        enableEvents: true,
      })
      .then(() => setReady(true))
      .catch((error) => console.warn("Flagsmith failed to load, showing control.", error));
  }, []);

  return <ReadyContext.Provider value={ready}>{children}</ReadyContext.Provider>;
}

// Returns the variant value of an experiment flag, or `fallback` (control) until flags load.
export function useExperiment(flag: string, fallback: string): string {
  const ready = useContext(ReadyContext);
  const [value, setValue] = useState(fallback);

  useEffect(() => {
    if (!ready) return;
    const result = flagsmith.getExperimentFlag(flag);
    if (result?.enabled && result.value != null) setValue(String(result.value));
  }, [ready, flag, fallback]);

  return value;
}

export function track(event: string, value?: string | number) {
  if (!ENVIRONMENT_KEY) return;
  flagsmith.trackEvent(event, value === undefined ? undefined : { value });
}
