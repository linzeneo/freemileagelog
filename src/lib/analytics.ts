declare global {
  interface Window {
    __mlcEvents: object[];
    gtag?: (...args: unknown[]) => void;
    dataLayer: unknown[];
  }
}
export function event(name: string, params = {}) {
  const tags: Record<string, string> = {};
  try {
    for (const k of [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
    ]) {
      const v = new URLSearchParams(location.search).get(k);
      if (v) sessionStorage.setItem(k, v);
      tags[k] = sessionStorage.getItem(k) || "";
    }
  } catch {}
  (window.__mlcEvents ??= []).push({ event: name, ...tags, ...params });
  window.gtag?.("event", name, { ...tags, ...params });
}

// One start per route in this document, one completion per settled edit burst.
const started = new Set<string>();
let completion: number | undefined;
export function trackEdit() {
  const route = location.pathname;
  if (!started.has(route)) {
    started.add(route);
    event("tool_start");
  }
  window.clearTimeout(completion);
  completion = window.setTimeout(() => {
    if (location.pathname === route) event("tool_complete");
  }, 1200);
}
