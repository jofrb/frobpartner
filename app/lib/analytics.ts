export type AnalyticsEventName = "phone_click" | "sms_click" | "inquiry_submit";

export type AnalyticsLocation =
  | "hero"
  | "bottom_cta"
  | "utrustning_cta"
  | "header"
  | "utrustning_card";

export interface AnalyticsEventData {
  location?: AnalyticsLocation;
  equipment?: string;
  [key: string]: string | number | boolean | undefined;
}

type UmamiEventAttributes = {
  "data-umami-event": AnalyticsEventName;
} & Record<`data-umami-event-${string}`, string>;

declare global {
  interface Window {
    umami?: {
      track: (
        eventName: string,
        eventData?: Record<string, string | number | boolean>
      ) => void;
    };
  }
}

/**
 * Returns Umami `data-umami-event*` attributes for declarative click tracking
 * in Server and Client Components without extra client-side JavaScript.
 */
export function umamiEventProps(
  event: AnalyticsEventName,
  data?: AnalyticsEventData
): UmamiEventAttributes {
  const attrs: Record<string, string> = {
    "data-umami-event": event,
  };

  if (data) {
    for (const [key, value] of Object.entries(data)) {
      if (value !== undefined) {
        const normalizedKey = key.toLowerCase().replace(/[^a-z0-9-]/g, "-");
        attrs[`data-umami-event-${normalizedKey}`] = String(value);
      }
    }
  }

  return attrs as UmamiEventAttributes;
}

/**
 * Programmatically tracks a custom Umami event from Client Components
 * (e.g. form submissions or dynamic interactions). Safe no-op when analytics
 * is disabled or blocked.
 */
export function trackEvent(
  event: AnalyticsEventName,
  data?: AnalyticsEventData
): void {
  if (typeof window === "undefined" || !window.umami?.track) {
    return;
  }

  if (!data) {
    window.umami.track(event);
    return;
  }

  const cleanData: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(data)) {
    if (value !== undefined) {
      cleanData[key] = value;
    }
  }

  if (Object.keys(cleanData).length > 0) {
    window.umami.track(event, cleanData);
  } else {
    window.umami.track(event);
  }
}
