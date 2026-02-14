export type TrackEventInput = {
  eventName: string;
  category?: string;
  label?: string;
  value?: number;
  metadata?: Record<string, unknown>;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (
      command: "js" | "config" | "event" | "consent",
      targetId: string | Date,
      params?: Record<string, unknown>
    ) => void;
  }
}

function isBrowser() {
  return typeof window !== "undefined";
}

function getGaId() {
  return process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
}

export function trackEvent({
  eventName,
  category,
  label,
  value,
  metadata,
}: TrackEventInput) {
  if (!isBrowser()) return;
  if (!window.gtag) return;

  const params: Record<string, unknown> = {
    event_category: category,
    event_label: label,
    value,
    ...metadata,
  };

  // Remove undefined to keep payload clean
  Object.keys(params).forEach((key) => {
    if (params[key] === undefined) delete params[key];
  });

  window.gtag("event", eventName, params);
}

export function trackPageView(path: string) {
  if (!isBrowser()) return;
  const gaId = getGaId();
  if (!gaId) return;
  if (!window.gtag) return;

  window.gtag("config", gaId, {
    page_path: path,
  });
}
