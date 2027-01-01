import "./style.css";
import { pages } from "../lib/pages.mjs";
import Consent from "../components/AnalyticsScripts";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav className="wrap flex items-center justify-between">
            <a href="/" className="brand">
              <svg width="36" height="36" viewBox="0 0 36 36">
                <rect width="36" height="36" rx="9" fill="#1e3a5f" />
                <path
                  d="M8 28L14 8M28 28L22 8M18 9V27"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeDasharray="21 0 21 0 5 4"
                />
              </svg>
              FreeMileageLog
            </a>
            <details className="mobileMenu">
              <summary>Menu ☰</summary>
              <div>
                {[
                  "Mileage Log",
                  "2027 Rates",
                  "2026 Split",
                  "Reimbursement",
                  "Print Template",
                  "Guides",
                ].map((label, i) => (
                  <a key={label} href={i === 5 ? "#guides" : "/" + pages[i][0]}>
                    {label}
                  </a>
                ))}
              </div>
            </details>
            <div className="flex gap-7">
              <a href="/">Mileage log</a>
              <a href="/irs-mileage-rate-2027">2027 rates</a>
              <a href={"/" + pages[2][0]}>2026 split calculator</a>
              <a href={"/" + pages[4][0]}>Print template</a>
              <a href="#guides">Guides ↓</a>
            </div>
          </nav>
        </header>
        {children}
        <footer id="guides" className="wrap">
          <h2>Tools & guides</h2>
          <div className="grid md:grid-cols-3 gap-3 my-6">
            {pages.map(([s, t]) => (
              <a href={"/" + s} key={s}>
                {t}
              </a>
            ))}
          </div>
        </footer>
        <Consent
          clarityId={
            process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID ??
            (process.env.NODE_ENV === "production" ? "1020bwvhorv" : "")
          }
          measurementId={
            process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ??
            (process.env.NODE_ENV === "production" ? "G-V3F1P1TS63" : "")
          }
        />
      </body>
    </html>
  );
}
