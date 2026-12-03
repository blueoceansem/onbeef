declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export const ATTRIBUTION_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"] as const;
export type Attribution = Partial<Record<(typeof ATTRIBUTION_KEYS)[number], string>>;

/** Reads UTM params and fbclid from a query string; only non-empty values, trimmed and capped. */
export function readAttribution(search: string): Attribution {
  const params = new URLSearchParams(search);
  const out: Attribution = {};
  for (const key of ATTRIBUTION_KEYS) {
    const v = params.get(key)?.trim();
    if (v) out[key] = v.slice(0, 500);
  }
  return out;
}

/** Sends a Meta Pixel standard event. Never pass form/personal data here. */
export function trackPixel(event: "PageView" | "Lead" | "Contact", params?: Record<string, string>) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  if (params) window.fbq("track", event, params);
  else window.fbq("track", event);
}

/** Sends only business-size categories to Meta. */
export function trackQualifiedLead(pedidos_mes: string, lojas: string) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  window.fbq("trackCustom", "LeadQualificado", { pedidos_mes, lojas });
}
