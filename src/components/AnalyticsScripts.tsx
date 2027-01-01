"use client";
import { useEffect, useState } from "react";
import { event } from "../lib/analytics";
import AdSlot from "./AdSlot";
export default function Consent({ measurementId }: { measurementId: string }) {
  const [choice, set] = useState("pending");
  useEffect(() => {
    try {
      set(localStorage.consent || "");
    } catch {
      set("");
    }
    const listeners = new AbortController();
    document.addEventListener(
      "toggle",
      (e) => {
        if (
          e.target instanceof HTMLDetailsElement &&
          e.target.open &&
          e.target.hasAttribute("data-faq")
        )
          event("faq_expand");
      },
      { capture: true, signal: listeners.signal },
    );
    document.addEventListener(
      "click",
      (e) => {
        if ((e.target as Element).closest("a,button")) event("cta_click");
      },
      { signal: listeners.signal },
    );
    return () => listeners.abort();
  }, []);
  useEffect(() => {
    if (choice !== "yes") return;
    const g = measurementId,
      c = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID,
      a = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
    function load(src: string) {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      document.head.append(s);
    }
    if (g) {
      window.dataLayer ??= [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", g);
      load("https://www.googletagmanager.com/gtag/js?id=" + g);
    }
    if (c) load("https://www.clarity.ms/tag/" + c);
    if (a)
      load(
        "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
          a,
      );
  }, [choice, measurementId]);
  function choose(v: string) {
    set(v);
    try {
      localStorage.consent = v;
    } catch {}
  }
  return (
    <>
      {choice === "yes" && <AdSlot />}
      {!choice && (
        <aside className="cookie">
          <div className="wrap flex items-center gap-4 flex-wrap">
            <span className="grow">
              We use optional cookies for analytics and ads.{" "}
              <a href="/privacy-policy">Privacy policy</a>
            </span>
            <button onClick={() => choose("no")}>Essential Only</button>
            <button className="primary" onClick={() => choose("yes")}>
              Accept
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
