import { articles } from "../lib/editorial";
import Article from "../components/Article";
import { pages, base, disclaimer } from "../lib/pages.mjs";
import { periods, rates } from "../lib/irs-rates";
import Tool from "../components/Tool";
export function meta(i: number) {
  const [s, t, d] = pages[i];
  const title = [
    "Free IRS Mileage Log Generator for 2026 and 2027 Trips",
    "2027 IRS Mileage Rate Calculator and Comparison Table",
    "2026 Split Mileage Rate Calculator for Both Half Years",
    "Mileage Reimbursement Calculator for Company Drivers",
    "Printable Mileage Log Template | Free US Letter PDF",
    "Uber & Lyft Mileage Log Guide for Rideshare Drivers",
    "DoorDash and Instacart Delivery Driver Mileage Guide",
    "Real Estate Agent Mileage Log and Property Visit Guide",
    "Freelancer and 1099 Mileage Guide for Schedule C Logs",
    "Small Business Mileage Guide for Owners and Employees",
    "Medical Mileage Deduction Guide and Trip Calculator",
    "Charity and Volunteer Mileage Guide and Calculator",
    "Standard Mileage vs. Actual Expenses | Cost Calculator",
    "IRS Mileage Record Requirements and Commuting Guide",
    "About FreeMileageLog | Mileage Rate Sources and Methods",
    "Contact FreeMileageLog | Report Issues and Rate Corrections",
    "Privacy Policy | FreeMileageLog Local Records and Cookies",
    "Terms of Use | FreeMileageLog Estimates and Driver Logs",
  ][i];
  return {
    title,
    description:
      d +
      (d.length < 69
        ? " Explore practical examples and tools for private, browser-based mileage records."
        : " Use free local tools for mileage records without signing up."),
    alternates: { canonical: base + s },
    openGraph: {
      title,
      siteName: "FreeMileageLog",
      url: base + s,
      type: "website",
      images: [base + "og-image.svg"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      images: [base + "og-image.svg"],
    },
  };
}
export default function View({ i }: { i: number }) {
  const [s, t, d, a, b, c] = pages[i],
    url = base + s;
  const faq =
    articles[i]?.faq ??
    [
      [
        "How are rates selected?",
        "Trip dates select the period. Category selects the per-mile amount.",
      ],
      [
        "Where are records saved?",
        "This browser saves your draft. Download JSON to move between devices.",
      ],
      [
        "How do I import trips?",
        "Use CSV columns Date,Destination,Purpose,Miles,Category with YYYY-MM-DD dates.",
      ],
      [
        "How do I calculate business use?",
        "Select a single year and enter both odometer readings. Business miles are divided by annual miles.",
      ],
      ["How does 2026 split?", "June 30 closes H1. July 1 begins H2."],
      [
        "Can I use a company rate?",
        "Expand Custom reimbursement rate to override all categories.",
      ],
      [
        "How do I create a PDF?",
        "Choose Print / Save PDF and select Save as PDF in the print dialog.",
      ],
      [
        "Can I double a return trip?",
        "Expand Odometer & round trip when the return distance equals the outbound distance.",
      ],
    ].slice(0, i ? 2 : 8);
  const graph = [
    { "@type": "Organization", name: "FreeMileageLog", url: base },
    { "@type": "WebSite", name: "FreeMileageLog", url: base },
    {
      "@type": "SoftwareApplication",
      name: "FreeMileageLog",
      operatingSystem: "Web",
      applicationCategory: "FinanceApplication",
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: (i ? ["Home", t] : ["Home"]).map((name, j) => ({
        "@type": "ListItem",
        position: j + 1,
        name,
        item: j ? url : base,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    },
  ];
  return (
    <main className={i ? "wrap narrow" : "wrap"}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": graph,
          }),
        }}
      />
      <div className="intro">
        <small>
          {i
            ? i >= 14
              ? "FreeMileageLog"
              : i >= 5
                ? "Driver guide"
                : "Mileage tools"
            : "2026 split rates   /   2027 ready"}
        </small>
        <h1>{t}</h1>
        <p>{d}</p>
        {!i && <span>✓　Private · Saved in this browser</span>}
      </div>
      {i < 14 && <Tool i={i} />}
      <p className="legal">{disclaimer}</p>
      <div className="reading">
        {i >= 14 && (
          <section>
            <p>{a}</p>
            {i === 15 && (
              <a href="mailto:hello@freemileagelog.com">Email support</a>
            )}
          </section>
        )}
        {articles[i] && <Article i={i} />}
        {i === 3 && (
          <section>
            <h2>Accountable plans</h2>
            <p>
              Document the business connection, substantiate expenses promptly
              and return excess advances. Ask payroll to confirm whether
              payments qualify for non-taxable treatment. Projections assume 52
              weeks.
            </p>
          </section>
        )}
        {i === 0 && (
          <section>
            <h2>From sample trips to your first export</h2>
            <p>
              Clear the sample rows and choose the year you want to review.
              Enter a driver and one vehicle. If you use several vehicles, save
              a JSON backup for each one before starting the next log.
            </p>
            <p>
              Add the date, route and purpose for your first drive. Enter miles
              directly or expand the odometer fields to calculate the distance.
              Use the round trip option only for a one-way entry with an
              identical return distance. A reading taken after returning already
              includes both legs.
            </p>
            <p>
              For a spreadsheet import, put Date, Destination, Purpose, Miles
              and Category in that order on the first line. Use dates such as
              2026-07-01 and a category of business, medical or charity.
              Imported trips join the existing rows, so check for duplicates.
            </p>
            <p>
              Before printing, select one tax year and compare each period with
              your records. Download a CSV for spreadsheet review and keep a
              JSON backup to restore the editable draft. Clearing browser
              storage removes the local copy.
            </p>
          </section>
        )}
        {[0, 1, 2, 14].includes(i) && (
          <section>
            <h2>
              {i === 2
                ? "How to split your 2026 log"
                : "Standard mileage rates"}
            </h2>
            <p>
              Multiply miles by the rate for each trip date, then add the
              amounts before rounding. For example, 100 business miles in June
              2026 and 100 in July total $148.50.
            </p>
            <table>
              <thead>
                <tr>
                  <th>Period</th>
                  <th>Business</th>
                  <th>Medical / qualifying military moving</th>
                  <th>Charity</th>
                </tr>
              </thead>
              <tbody>
                {periods.map((p, j) => (
                  <tr key={p}>
                    <td>{p}</td>
                    {rates[j].map((x) => (
                      <td key={x}>${x.toFixed(3)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}
        {i === 14 && (
          <section>
            <h2>Rate references</h2>
            <p>
              2024 · Notice 2024-8. 2025 · Notice 2025-5. 2026 · January
              standard rate and July adjustment. 2027 · IR-2026-155 and Notice
              2027-2.
            </p>
          </section>
        )}
        <section>
          <h2>Publication 463 checklist</h2>
          <p>
            Write down each trip while the details are fresh. At the start of
            the year, photograph the Jan 1 odometer reading. Subtract it from
            the Dec 31 reading to check the full year’s distance. Compare that
            figure with business, commuting and other personal miles.
            Investigate gaps before closing the log.
          </p>
          {i === 10 && (
            <a href="https://www.irs.gov/publications/p502">
              IRS Publication 502 · Medical expenses ↗{" "}
            </a>
          )}
          {i === 11 && (
            <a href="https://www.irs.gov/publications/p526">
              IRS Publication 526 · Charitable contributions ↗{" "}
            </a>
          )}
          <p>
            Record the date, route, mileage and specific purpose near the time
            of travel. Separate commuting and personal errands. Reconcile each
            vehicle’s annual mileage with its opening and closing odometer
            readings.
          </p>
          <a href="https://www.irs.gov/publications/p463">
            IRS Publication 463 ↗
          </a>{" "}
          ·{" "}
          <a href="https://www.irs.gov/tax-professionals/standard-mileage-rates">
            IRS mileage rates ↗
          </a>
        </section>
        <section>
          <h2>Frequently asked questions</h2>
          {faq.map(([q, r]) => (
            <details data-faq key={q}>
              <summary>{q}</summary>
              <p>{r}</p>
            </details>
          ))}
        </section>
      </div>
    </main>
  );
}
