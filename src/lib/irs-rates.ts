export const periods = ["2024", "2025", "2026 H1", "2026 H2", "2027"];
export const rates = [
  [0.67, 0.21, 0.14],
  [0.7, 0.21, 0.14],
  [0.725, 0.205, 0.14],
  [0.76, 0.235, 0.14],
  [0.765, 0.225, 0.14],
];
export const cats = ["business", "medical", "charity"];
export function period(d: string) {
  return (
    d.slice(0, 4) +
    (d.startsWith("2026") ? (d < "2026-07-01" ? " H1" : " H2") : "")
  );
}
export function rate(d: string, c: string) {
  return rates[periods.indexOf(period(d))]?.[cats.indexOf(c)] ?? 0;
}
export function trip(
  date = "2027-01-01",
  destination = "",
  purpose = "",
  miles = "",
  category = "business",
) {
  return {
    date,
    destination,
    purpose,
    miles,
    category,
    start: "",
    end: "",
    round: false,
  };
}
export type Trip = ReturnType<typeof trip>;
export const miles = (t: Trip) =>
  Math.max(0, t.start && t.end ? +t.end - +t.start : +t.miles) *
  (t.round ? 2 : 1);
export const usage = (b: number, s: string, e: string) =>
  s && +e > +s ? (100 * b) / (+e - +s) : null;
export const actual = (cost: number, b: number, total: number) =>
  total ? (cost * b) / total : 0;
export function summary(rows: Trip[], custom = "") {
  return periods
    .map((p) =>
      rows
        .filter((t) => period(t.date) === p)
        .reduce(
          (a, t) => ({
            p,
            n: a.n + miles(t),
            v: a.v + miles(t) * (custom ? +custom : rate(t.date, t.category)),
            b: a.b + (t.category === "business" ? miles(t) : 0),
            count: a.count + 1,
          }),
          { p, n: 0, v: 0, b: 0, count: 0 },
        ),
    )
    .filter((a) => a.count);
}
export function csv(rows: Trip[], custom = "") {
  return (
    "\ufeffDate,Destination,Purpose,Miles,Category,Start,End,Round,Entered,Rate,Estimate\r\n" +
    rows
      .map((t) => {
        const r = custom ? +custom : rate(t.date, t.category);
        return [
          t.date,
          t.destination,
          t.purpose,
          miles(t),
          t.category,
          t.start,
          t.end,
          t.round,
          t.miles,
          r,
          (miles(t) * r).toFixed(2),
        ]
          .map(
            (x) =>
              '"' +
              String(x)
                .replace(/^[=+@-]/, "'$&")
                .replaceAll('"', '""') +
              '"',
          )
          .join(",");
      })
      .join("\r\n")
  );
}
export function parse(s: string) {
  let q = false,
    f = "",
    row: string[] = [];
  const data: string[][] = [];
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '"') {
      if (q && s[i + 1] === '"') {
        f += c;
        i++;
      } else q = !q;
    } else if (!q && ",\r\n".includes(c)) {
      row.push(f);
      f = "";
      if (c !== ",") {
        if (row.some(Boolean)) data.push(row);
        row = [];
      }
    } else f += c;
  }
  row.push(f);
  if (row.some(Boolean)) data.push(row);
  if (
    q ||
    data.length < 2 ||
    data.shift()?.slice(0, 5).join(",").trim().toLowerCase() !==
      "date,destination,purpose,miles,category"
  )
    throw Error();
  return data.map(
    ([d, a, p, m, c, start = "", end = "", r = "", entered = m]) => {
      c = c.toLowerCase();
      if (
        !rate(d, c) ||
        new Date(d).toISOString().slice(0, 10) !== d ||
        !m ||
        ![m, start, end, entered].every((x) => Number.isFinite(+x) && +x >= 0)
      )
        throw Error();
      return { ...trip(d, a, p, entered, c), start, end, round: r === "true" };
    },
  );
}
