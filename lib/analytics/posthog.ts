import type { PostHog, Properties } from "posthog-js";
import { posthogConfig } from "./posthog-client";

/**
 * PostHog is a third of the site's script, so it is fetched only when it has something to do: when a person shows up
 * (see `instrumentation-client.ts`) or when one of the calls below is made. Import `posthog` from here, never from "posthog-js".
 */
let loading: Promise<PostHog | null> | undefined;

export function loadPosthog() {
  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;
  if (!token || !host) return Promise.resolve(null);
  loading ??= import("posthog-js").then(({ default: client }) => {
    client.init(token, posthogConfig(host));
    return client;
  }).catch(() => {
    loading = undefined; // the network dropped; the next call tries again
    return null;
  });
  return loading;
}

export const posthog = {
  capture(event: string, properties?: Properties) {
    void loadPosthog().then((client) => client?.capture(event, properties));
  },
  captureException(error: unknown) {
    void loadPosthog().then((client) => client?.captureException(error));
  },
};
