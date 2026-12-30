"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { dashboardStats } from "@/lib/admin-stats";

const metrics = [
  ["users", "Nowe konta", "auth.users"],
  ["conversations", "Nowe rozmowy", "conversations"],
  ["tokens", "Tokeny", "api_usage"],
  ["cost", "Koszt tokenów · szacunek", "api_usage"],
] as const;
const day = (date: string) => date.slice(5).split("-").reverse().join(".");
function display(n: number | null, usd: boolean) {
  if (n === null) return "brak danych";
  if (!usd) return n.toLocaleString("pl-PL");
  if (n > 0 && n < 0.000001) return "< 0,000001 USD";
  return n.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 6 }) + " USD";
}

export default function Charts({ points, totals }: Awaited<ReturnType<typeof dashboardStats>>) {
  const period = day(points[0].date) + " – " + day(points[points.length - 1].date);
  return <>

    <div className="admin-metrics">
      {metrics.map(([key,title,table]) => <div key={key}>
        <span>{title}</span>
        <strong>{display(totals[key], key === "cost")}</strong>
        {key === "tokens" && <div className="token-split">
          <small>Wejściowe {display(totals.input,false)}</small>
          <small>Wyjściowe {display(totals.output,false)}</small>
        </div>}
        {key === "cost" && totals.unpriced > 0 && <small className="unpriced">
          {totals.cost !== null && "Suma częściowa. "}Wywołania bez wyceny: {totals.unpriced}
        </small>}
        <small>{table} · {period}</small>
      </div>)}
    </div>
    <div className="admin-charts">
      {metrics.map(([key,title]) => {
        const usd = key === "cost";
        const missing = points.filter(d => d[key] === null);
        return <section key={key}>
          <h2>{title}{usd && " (USD)"}</h2>
          {key === "tokens" && <div className="token-split"><small>Wejściowe</small><small>Wyjściowe</small></div>}
          {missing.length === points.length ? <p className="muted">brak danych</p> :
            <ResponsiveContainer width="100%" height={215} minWidth={0}>
              <BarChart data={points} margin={{top:12,right:6,bottom:0,left:0}}>
                <CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="4 4"/>
                <XAxis dataKey="date" tickFormatter={day} interval="preserveStartEnd" minTickGap={6} tickLine={false} axisLine={false} tick={{fontSize:11,fill:"var(--muted)"}}/>
                <YAxis width={48} allowDecimals={usd} tickLine={false} axisLine={false} tick={{fontSize:11,fill:"var(--muted)"}}
                  tickFormatter={n => Number(n).toLocaleString("pl-PL", { notation:"compact", maximumSignificantDigits:3 })}/>
                <Tooltip cursor={{fill:"var(--bubble)"}} contentStyle={{background:"var(--panel)",borderRadius:12}}
                  filterNull={false} formatter={value => display(value == null ? null : Number(value), usd)}/>
                {key === "tokens" ? <>
                  <Bar dataKey="input" stackId="tokens" name="Wejściowe" fill="var(--link)" maxBarSize={42} isAnimationActive={false}/>
                  <Bar dataKey="output" stackId="tokens" name="Wyjściowe" fill="var(--token-output)" maxBarSize={42} isAnimationActive={false}/>
                </> : <Bar dataKey={key} name={title} fill="var(--link)" radius={[6,6,0,0]} maxBarSize={42} isAnimationActive={false}/>}
              </BarChart>
            </ResponsiveContainer>}
          {missing.length > 0 && missing.length < points.length && <small>Brak danych dla {missing.map(d => day(d.date)).join(", ")}</small>}
        </section>;
      })}
    </div>
    <p className="muted">Szacunek obejmuje zapisane tokeny wejściowe i wyjściowe, bez dodatkowych opłat za narzędzia.
      Dzień bez wywołań ma na wykresie wartość 0. Jeśli brakuje ceny lub pomiaru, sumujemy tylko wycenione wywołania. Szczegóły znajdziesz w tabeli.</p>
    <details className="admin-days"><summary>Dzienne wartości w tabeli</summary>
      <div className="table-wrap"><table className="compare-table">
        <thead><tr><th>Data</th>{metrics.map(([k,t]) => <th key={k}>{t}</th>)}<th>Wejściowe</th><th>Wyjściowe</th><th>Bez wyceny</th></tr></thead>
        <tbody>{points.map(p => <tr key={p.date}><th>{p.date}</th>
          {metrics.map(([k]) => <td key={k}>{display(p[k],k === "cost")}</td>)}<td>{display(p.input,false)}</td><td>{display(p.output,false)}</td><td>{p.unpriced}</td></tr>)}</tbody>
      </table></div>
    </details>
  </>;
}
