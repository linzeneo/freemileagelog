"use client";
import { useState, useEffect } from "react";
import {
  trip,
  Trip,
  periods,
  rates,
  cats,
  rate,
  miles,
  summary,
  usage,
  actual,
  parse,
  csv,
} from "../lib/irs-rates";
import { event, trackEdit } from "../lib/analytics";
const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const num = (n: number) =>
  n.toLocaleString("en-US", { maximumFractionDigits: 2 });
const sample = [
  trip("2026-03-12", "Office → Westlake", "Client Meeting", "42"),
  trip("2026-06-24", "Austin → Round Rock", "Supply Run", "36"),
  trip("2026-09-08", "Downtown → Airport", "Delivery Route", "58"),
  trip("2027-01-15", "Office → Cedar Park", "Property Showing", "64"),
];
const key = "freemileagelog_draft_v1";
const init = {
  rows: sample,
  name: "",
  vehicle: "",
  year: "All",
  start: "",
  end: "",
  custom: "",
};
export default function Tool({ i }: { i: number }) {
  const [d, set] = useState(init),
    [ready, loaded] = useState(false),
    [msg, say] = useState(""),
    [count, N] = useState(15),
    [orientation, O] = useState("portrait");
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) set(validate(JSON.parse(raw)));
    } catch {
      say("Draft unavailable. Keep a JSON backup.");
    }
    loaded(true);
  }, []);
  useEffect(() => {
    if (ready && !i)
      try {
        localStorage.setItem(key, JSON.stringify(d));
      } catch {
        say("Local save unavailable. Download a backup.");
      }
  }, [d, ready, i]);
  function validate(x: typeof init) {
    if (
      !Object.keys(init).every(
        (k) => k === "rows" || typeof x[k as keyof typeof init] === "string",
      ) ||
      !Array.isArray(x.rows) ||
      !x.rows.every((t) =>
        Object.keys(trip()).every(
          (k) => typeof t[k as keyof Trip] === typeof trip()[k as keyof Trip],
        ),
      )
    )
      throw Error();
    return x;
  }
  function update(p: Partial<typeof d>) {
    trackEdit();
    set({ ...d, ...p });
    say("");
  }
  const { rows, year, start, end, custom } = d;
  const visible = rows.filter((t) => year === "All" || t.date.startsWith(year)),
    parts = summary(visible, custom);
  const total = parts.reduce((a, t) => a + t.v, 0),
    distance = parts.reduce((a, t) => a + t.n, 0),
    business = parts.reduce((a, t) => a + t.b, 0);
  const annualUse = +start >= 0 ? usage(business, start, end) : null;
  const use = year === "All" ? null : annualUse;
  const suggestedYear =
    parts.find((t) => t.p.startsWith("2026"))?.p.slice(0, 4) ??
    parts.at(-1)?.p.slice(0, 4) ??
    "2027";
  const pct = use === null ? "—" : num(use) + "%";
  const title = custom ? "Reimbursement" : "Estimated deduction";
  const lines = [
    "Driver: " + d.name + "   Vehicle: " + d.vehicle,
    "Tax year: " + year,
    "Jan 1 / Dec 31 odometer: " + start + " – " + end,
    visible.length +
      " trips • " +
      num(distance) +
      " miles • Business use " +
      pct,
    ...parts.map((t) => t.p + "   " + num(t.n) + " mi   " + money(t.v)),
    title + " " + money(total),
  ].join("\n");
  function download(format: string, data: string) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([data], { type: "text/plain;charset=utf-8" }),
    );
    a.download = "FreeMileageLog-" + year + "." + format;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    event("result_download", { format });
  }
  function print() {
    event("result_download", { format: "pdf" });
    window.print();
  }
  function upload(ext: string) {
    return (
      <label className="btn">
        {ext === "csv" ? "Import CSV" : "Restore JSON"}
        <input
          hidden
          type="file"
          accept={"." + ext}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const r = new FileReader();
            r.onload = () => {
              try {
                const s = String(r.result);
                if (ext === "csv")
                  update({ rows: rows.concat(parse(s)), year: "All" });
                else if (confirm("Replace current log with backup?"))
                  update(validate(JSON.parse(s)));
              } catch {
                event("tool_error");
                say(
                  "Invalid file. CSV needs Date,Destination,Purpose,Miles,Category.",
                );
              }
            };
            r.readAsText(file);
            e.target.value = "";
          }}
        />
      </label>
    );
  }
  function profile(
    k: Exclude<keyof typeof init, "rows">,
    label: string,
    hint: string,
    type = "text",
  ) {
    return (
      <label>
        {label}
        <input
          type={type}
          min="0"
          step="any"
          value={d[k]}
          placeholder={hint}
          onChange={(e) => update({ [k]: e.target.value })}
        />
      </label>
    );
  }
  if (i === 4)
    return (
      <section onChange={trackEdit}>
        <div className="flex gap-3 flex-wrap">
          <select aria-label="Rows" onChange={(e) => N(+e.target.value)}>
            {[15, 25, 40].map((n) => (
              <option value={n} key={n}>
                {n} rows
              </option>
            ))}
          </select>
          <select aria-label="Orientation" onChange={(e) => O(e.target.value)}>
            <option>portrait</option>
            <option>landscape</option>
          </select>
          <button className="primary" onClick={print}>
            Print / Save PDF
          </button>
        </div>
        <style>{"@page{size:letter " + orientation + ";margin:.4in}"}</style>
        <p>Driver __________________ Vehicle __________________ Year ______</p>
        <p>
          Jan 1 __________ Dec 31 __________ Signature ______________ Date
          ______
        </p>
        <table>
          <thead>
            <tr>
              {[
                "Date",
                "Route",
                "Purpose",
                "Category",
                "Start",
                "End",
                "Miles",
              ].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: count }, (_, j) => (
              <tr key={j}>
                {Array.from({ length: 7 }, (_, k) => (
                  <td
                    key={k}
                    style={{
                      height:
                        orientation === "portrait" ? 560 / count : 355 / count,
                    }}
                  />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    );
  if (i) return <Calc i={i} />;
  return (
    <div data-clarity-mask="true">
      <div className="kpis">
        {[
          ["Total trips", visible.length],
          ["Deductible miles", num(distance)],
          [title, money(total)],
          ["Business use", pct],
        ].map(([k, v]) => (
          <div key={k}>
            <small>{k}</small>
            {k === "Business use" && year === "All" && annualUse !== null ? (
              <div className="yearHint">
                Select a tax year
                <button onClick={() => update({ year: suggestedYear })}>
                  Use {suggestedYear}
                </button>
              </div>
            ) : (
              <strong>{v}</strong>
            )}
          </div>
        ))}
      </div>
      <div className="parts flex flex-wrap gap-5">
        {parts.map((t) => (
          <span key={t.p}>
            <b>{t.p}</b>　{num(t.n)} mi　<em>{money(t.v)}</em>
          </span>
        ))}
      </div>
      <section className="profile">
        <div className="fields">
          {profile("name", "Driver / Business", "Optional")}
          {profile("vehicle", "Vehicle", "Make and model")}
          <label>
            Tax year
            <select
              value={year}
              onChange={(e) => update({ year: e.target.value })}
            >
              {["All", "2027", "2026", "2025", "2024"].map((y) => (
                <option key={y} value={y}>
                  {y === "All"
                    ? "All years"
                    : y === "2026"
                      ? "2026 (Split H1/H2)"
                      : y}
                </option>
              ))}
            </select>
          </label>
          {profile("start", "Jan 1 odometer", "Start miles", "number")}
          {profile("end", "Dec 31 odometer", "End miles", "number")}
        </div>
        <details>
          <summary>Custom reimbursement rate</summary>
          {profile("custom", "Rate per mile ($)", "Use IRS rates", "number")}
        </details>
      </section>
      <section className="ledger">
        <div className="flex gap-2 items-center flex-wrap mb-4">
          <h2 className="grow">Trip log</h2>
          {JSON.stringify(rows) === JSON.stringify(sample) ? (
            <button className="link" onClick={() => update({ rows: [] })}>
              Clear Sample / Start Fresh
            </button>
          ) : (
            <>
              <button
                onClick={() =>
                  confirm("Replace trips with samples?") &&
                  update({ rows: sample, year: "All" })
                }
              >
                Load Sample 2026/2027 Log
              </button>
              <button
                onClick={() =>
                  confirm("Clear all trips?") && update({ rows: [] })
                }
              >
                Clear All
              </button>
            </>
          )}
          {upload("csv")}
          <button
            className="primary"
            onClick={() =>
              update({
                rows: [
                  ...rows,
                  trip((year === "All" ? "2027" : year) + "-01-01"),
                ],
              })
            }
          >
            + Add Trip
          </button>
        </div>
        <datalist id="presets">
          {sample.map((t) => (
            <option key={t.purpose}>{t.purpose}</option>
          ))}
        </datalist>
        <div className="gridrow header">
          {[
            "Date",
            "Origin / Destination",
            "Business purpose",
            "Category",
            "Miles",
            "Rate / mi",
            custom ? "Amount" : "Deduction",
            "Actions",
          ].map((k) => (
            <span key={k}>{k}</span>
          ))}
        </div>
        {visible.map((t) => {
          const j = rows.indexOf(t),
            r = custom ? +custom : rate(t.date, t.category);
          function change(p: Partial<Trip>) {
            update({
              rows: rows.map((x, k) => (k === j ? { ...t, ...p } : x)),
            });
          }
          function field(k: Exclude<keyof Trip, "round">, type = "text") {
            return (
              <input
                aria-label={k}
                placeholder={k}
                type={type}
                min={type === "date" ? "2024-01-01" : "0"}
                max={type === "date" ? "2027-12-31" : undefined}
                step="any"
                list={k === "purpose" ? "presets" : undefined}
                value={t[k]}
                disabled={k === "miles" && !!(t.start && t.end)}
                onChange={(e) => change({ [k]: e.target.value })}
              />
            );
          }
          return (
            <article key={j}>
              <div className="gridrow">
                {field("date", "date")}
                {field("destination")}
                {field("purpose")}
                <select
                  aria-label="category"
                  value={t.category}
                  onChange={(e) => change({ category: e.target.value })}
                >
                  {cats.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
                <div>
                  {(t.start && t.end) || t.round ? (
                    <b>{num(miles(t))} mi</b>
                  ) : (
                    field("miles", "number")
                  )}
                </div>
                <span>{r ? "$" + r.toFixed(3) : "Check date"}</span>
                <em>{money(miles(t) * r)}</em>
                <div className="flex">
                  <button
                    title="Duplicate Row"
                    onClick={() => update({ rows: [...rows, { ...t }] })}
                  >
                    ⧉
                  </button>
                  <button
                    title="Delete Row"
                    onClick={() =>
                      update({ rows: rows.filter((_, k) => j !== k) })
                    }
                  >
                    ×
                  </button>
                </div>
              </div>
              <details>
                <summary>Odometer & round trip {t.round ? "×2" : ""}</summary>
                <div className="flex gap-3 flex-wrap">
                  <label>Start{field("start", "number")}</label>
                  <label>End{field("end", "number")}</label>
                  {t.round && <label>One way{field("miles", "number")}</label>}
                  <label>
                    <input
                      type="checkbox"
                      checked={t.round}
                      onChange={(e) => change({ round: e.target.checked })}
                    />{" "}
                    Round Trip ×2
                  </label>
                </div>
              </details>
            </article>
          );
        })}
        <div className="flex flex-wrap gap-2 mt-5">
          <button className="primary" onClick={print}>
            Print / Save PDF
          </button>
          <button onClick={() => download("csv", csv(visible, custom))}>
            Download CSV
          </button>
          <button onClick={() => download("txt", lines)}>
            IRS Summary TXT
          </button>
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(lines);
                event("result_copy");
                say("Copied summary");
              } catch {
                say("Clipboard unavailable. Download TXT.");
              }
            }}
          >
            Copy Summary
          </button>
          <button onClick={() => download("json", JSON.stringify(d))}>
            Save JSON
          </button>
          {upload("json")}
          <button
            className="link"
            onClick={() => {
              if (confirm("Remove draft and cookie choice?")) {
                localStorage.removeItem(key);
                localStorage.removeItem("consent");
                location.reload();
              }
            }}
          >
            Clear Local Data
          </button>
        </div>
        {msg}
      </section>
      <div className="printonly">
        <pre>{lines}</pre>
        <table>
          <thead>
            <tr>
              {[
                "Date",
                "Route",
                "Purpose",
                "Category",
                "Start",
                "End",
                "Miles",
                "Rate",
                "Amount",
              ].map((k) => (
                <th key={k}>{k}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((t, j) => (
              <tr key={j}>
                {[
                  t.date,
                  t.destination,
                  t.purpose,
                  t.category,
                  t.start,
                  t.end,
                  miles(t),
                  custom || rate(t.date, t.category),
                  money(
                    miles(t) * (custom ? +custom : rate(t.date, t.category)),
                  ),
                ].map((x, k) => (
                  <td key={k}>{x}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p>Signature _________________________ Date ____________</p>
      </div>
    </div>
  );
}
function Calc({ i }: { i: number }) {
  const [a, A] = useState(
      i === 2 ? 2500 : i === 12 ? 6000 : i === 3 ? 100 : 100 + i * 10,
    ),
    [b, B] = useState(i === 3 ? 0.6 : 3200),
    [c, C] = useState(12000),
    [p, P] = useState(4),
    [k, K] = useState(i === 10 ? 1 : i === 11 ? 2 : 0);
  const r = rates[p][k],
    v = i === 2 ? a * 0.725 + b * 0.76 : a * r;
  function field(label: string, n: number, set: (n: number) => void) {
    return (
      <label className="grow">
        {label}
        <input
          type="number"
          min="0"
          step="any"
          value={n || ""}
          onChange={(e) => {
            set(Math.max(0, +e.target.value));
          }}
        />
      </label>
    );
  }
  return (
    <section onChange={trackEdit}>
      <h2>{i === 2 ? "2026 business miles" : "Mileage calculator"}</h2>
      <div className="flex gap-5 my-6 flex-wrap">
        {field(
          i === 2 ? "Jan–Jun · 72.5¢ / mi" : i === 3 ? "Weekly miles" : "Miles",
          a,
          A,
        )}
        {i === 2 ? (
          field("Jul–Dec · 76¢ / mi", b, B)
        ) : (
          <>
            <label>
              Rate period
              <select value={p} onChange={(e) => P(+e.target.value)}>
                {periods.map((x, j) => (
                  <option key={x} value={j}>
                    {x}
                  </option>
                ))}
              </select>
            </label>
            {i !== 3 && i !== 12 && (
              <label>
                Category
                <select value={k} onChange={(e) => K(+e.target.value)}>
                  {cats.map((x, j) => (
                    <option key={x} value={j}>
                      {["Business", "Medical / Moving", "Charity"][j]}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </>
        )}
        {i === 3 && field("Company $ / mi", b, B)}
        {i === 12 && (
          <>
            {field("Annual expenses ($)", b, B)}
            {field("Annual miles", c, C)}
          </>
        )}
      </div>
      <div className="result">
        {i === 2
          ? "H1 " + money(a * 0.725) + "  +  H2 " + money(b * 0.76)
          : num(a) + " mi × $" + r.toFixed(3)}
        <strong>{money(v)}</strong>
        {i === 12 && (
          <p>
            Actual business share{" "}
            {a <= c && c ? money(actual(b, a, c)) : "Check annual miles"}
          </p>
        )}
        {i === 3 &&
          [1, 52 / 12, 52].map((x, j) => (
            <p key={j}>
              {["Weekly", "Monthly", "Annual"][j]} · Company {money(a * b * x)}{" "}
              / IRS {money(v * x)}
            </p>
          ))}
      </div>
    </section>
  );
}
