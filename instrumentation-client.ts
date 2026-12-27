import posthog from "posthog-js";
import { posthogConfig, whenPerson } from "@/lib/analytics/posthog-client";

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

if (token && host) {
  whenPerson(() => posthog.init(token, posthogConfig(host)));
} else if (process.env.NODE_ENV === "development") {
  const missingVariable = token
    ? "NEXT_PUBLIC_POSTHOG_HOST"
    : "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN";

  // a warning, not a throw: an error here stops the whole page from starting in development, and with it Renta's own tracker
  console.warn(
    `${missingVariable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This warning stops appearing once ${missingVariable} is configured`,
  );
}
