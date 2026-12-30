"use client";

import { useState } from "react";
import type { userStats } from "@/lib/admin-stats";
import { changeStatus } from "./actions";

type Row = Awaited<ReturnType<typeof userStats>>["rows"][number];
const when = (value: string) => new Date(value).toLocaleString("pl-PL", {
  timeZone: "Europe/Warsaw", dateStyle: "short", timeStyle: "short",
});

export default function Accounts({ rows }: { rows: Row[] }) {
  const [query, search] = useState("");
  const [order, sort] = useState("week-desc");
  const [busy, setBusy] = useState("");
  const [problem, setProblem] = useState("");
  const field = order.startsWith("week") ? "week" : "today";
  const direction = order.endsWith("desc") ? -1 : 1;
  const visible = rows.filter(row => row.email.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a,b) => direction * (a[field] - b[field]) || a.email.localeCompare(b.email));

  async function toggle(row: Row) {
    const verb = row.blocked ? "Odblokować" : "Zablokować";
    if (busy || !window.confirm(verb + " konto " + (row.email || row.id) + "?")) return;
    setBusy(row.id);
    setProblem("");
    try {
      const error = await changeStatus(row.id, !row.blocked);
      if (error) setProblem(error);
      else window.location.reload();
    } catch {
      setProblem("Nie udało się potwierdzić zmiany. Odśwież tabelę.");
    } finally {
      setBusy("");
    }
  }

  return <>
    <div className="admin-filters">
      <label>Szukaj konta<input type="search" value={query} placeholder="Adres e-mail" onChange={e => search(e.target.value)}/></label>
      <label>Sortuj według tokenów<select value={order} onChange={e => sort(e.target.value)}>
        <option value="week-desc">7 dni · od największego zużycia</option>
        <option value="week-asc">7 dni · od najmniejszego zużycia</option>
        <option value="today-desc">Dziś · od największego zużycia</option>
        <option value="today-asc">Dziś · od najmniejszego zużycia</option>
      </select></label>
      <span aria-live="polite">Konta {visible.length} / {rows.length}</span>
    </div>
    {problem && <p className="error" role="alert">{problem}</p>}
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Tabela kont">
      <table className="compare-table admin-users">
        <thead><tr><th>E-mail</th><th>Założono</th><th>Ostatnie logowanie</th><th>Rozmowy</th>
          <th>Tokeny<br/>7 dni</th><th>Tokeny<br/>dziś</th><th>Zablokowane próby</th><th>Stan</th><th>Akcja</th></tr></thead>
        <tbody>{visible.map(row => <tr key={row.id}>
          <td>{row.email || row.id}</td><td>{when(row.created)}</td><td>{row.last ? when(row.last) : "Nigdy"}</td>
          <td>{row.conversations ?? "brak danych"}</td><td>{row.week.toLocaleString("pl-PL")}</td>
          <td>{row.today.toLocaleString("pl-PL")}</td><td>{row.attempts}</td>
          <td><span className={row.blocked ? "admin-banned" : "admin-active"}>{row.blocked ? "Zablokowane" : "Aktywne"}</span></td>
          <td>{row.protectedAccount ? "Administrator" :
            <button type="button" disabled={!!busy} onClick={() => toggle(row)}>
              {busy === row.id ? "Zapisuję…" : row.blocked ? "Odblokuj" : "Zablokuj"}
            </button>}</td>
        </tr>)}</tbody>
      </table>
    </div>
    {!visible.length && <p>Brak pasujących kont.</p>}
  </>;
}
