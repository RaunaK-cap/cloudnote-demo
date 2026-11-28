// Simple analytics helpers using Flagsmith's trackEvent wrapper.
import { track } from "./flagsmith";

export function checkoutClick(name: string) {
  // existing checkout metric
  track("checkout_click", name);
}

export function paidSignup() {
  // record that the user completed a paid signup
  track("paid_signup");
}
