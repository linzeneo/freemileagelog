import { articles } from "../lib/editorial";
import { rates } from "../lib/irs-rates";
export default function Article({ i }: { i: number }) {
  const { heading, lead, rows, example, distance, checks } = articles[i];
  const category = i === 10 ? 1 : i === 11 ? 2 : 0;
  const values = distance.map((n, j) => n * rates[j + 2][category]);
  const usd = (v: number) =>
    v.toLocaleString("en-US", { style: "currency", currency: "USD" });
  return (
    <>
      <section className="scenarios">
        <h2>{heading}</h2>
        <p>{lead}</p>
        <table>
          <thead>
            <tr>
              <th scope="col">Scenario</th>
              <th scope="col">What to include, exclude or review</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([scenario, decision]) => (
              <tr key={scenario}>
                <th scope="row">{scenario}</th>
                <td>{decision}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <a href="/">Start a mileage log →</a>
      </section>
      <section className="worked">
        <h2>Worked example for 2026 and 2027</h2>
        <p>{example}</p>
        {distance.map((n, j) => (
          <div key={j}>
            <b>{["Jan–Jun 2026", "Jul–Dec 2026", "2027 estimate"][j]}</b>
            <span>
              {n.toLocaleString("en-US")} mi × $
              {rates[j + 2][category].toFixed(3)}
            </span>
            <em>{usd(values[j])}</em>
          </div>
        ))}
        <p>
          The two 2026 periods total <b>{usd(values[0] + values[1])}</b>. Keep
          the 2027 estimate on a separate annual record. It assumes a rate of{" "}
          {(rates[4][category] * 100).toFixed(1)}¢ per mile. Confirm the
          published rate before filing.
        </p>
      </section>
      <section>
        <h2>Three recordkeeping pitfalls to avoid</h2>
        <ol className="list-decimal pl-5 space-y-3 mt-4">
          {checks.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
      </section>
    </>
  );
}
