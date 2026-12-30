"use client";

import { displayError } from "@/app/components/displayError";

import { useState } from "react";
import Link from "next/link";
import type { Conversation } from "@/lib/conversations";
import UserMenu, { type HeaderUser } from "./UserMenu";

function countLabel(count: number): string {
  return count === 1 ? "1 wiadomość" : `${count} wiadomości`;
}

// Lista zapisanych rozmów. initial = null oznacza, że baza nie odpowiedziała.
export default function History({ initial, user }: { initial: Conversation[] | null; user: HeaderUser }) {
  const [removed, setRemoved] = useState<number[]>([]);
  const [asking, setAsking] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const available = initial?.filter(({ id }) => !removed.includes(id));
  const list = available?.filter(({ tytul }) => tytul.toLocaleLowerCase("pl").includes(query.trim().toLocaleLowerCase("pl")));

  async function remove(id: number) {
    setDeleting(true);
    setError("");
    const response = await fetch(`/api/rozmowy/${id}`, { method: "DELETE" }).catch(() => null);
    const data = await response?.json().catch(() => null);
    setDeleting(false);
    setAsking(null);
    if (response?.ok) setRemoved((ids) => [...ids, id]);
    else setError(data?.error ?? "Nie udało się usunąć rozmowy. Spróbuj ponownie.");
  }

  return (
    <div className="card">
      <header>
        <h1>Historia rozmów</h1>
        <Link className="new-chat" href="/?nowa=1" prefetch={false}>
          <span aria-hidden="true">＋</span> Nowa rozmowa
        </Link>
        <nav className="nav">
          <Link href="/" prefetch={false}>← Wróć do czatu</Link>
          <UserMenu user={user} />
        </nav>
      </header>
      {!!available?.length && (
        <input type="search" className="history-search" value={query} aria-label="Szukaj w tytułach rozmów"
          placeholder="Szukaj w tytułach rozmów, np. Lizbona" onChange={event => {
            setQuery(event.target.value);
            setAsking(null);
          }} />
      )}

      {error && <p className="error" role="alert">{displayError(error)}</p>}
      {!list && <p className="error">Nie udało się wczytać rozmów. Odśwież stronę za chwilę.</p>}
      {list?.length === 0 && <div className="message assistant">{available?.length ? "Nie znaleziono rozmów. Wpisz krótszą frazę lub wyczyść wyszukiwanie." : "Tu pojawią się Twoje rozmowy po pierwszej odpowiedzi asystenta."}</div>}
      {list && list.length > 0 && (
        <ul className="history">
          {list.map(({ id, tytul, data, liczba }) => (
            <li key={id}>
              <Link href={`/?rozmowa=${id}`} prefetch={false}>
                <strong>{tytul}</strong>
                <span className="small">
                  {data} · {countLabel(liczba)}
                </span>
              </Link>
              {asking === id ? (
                <div className="history-confirm" role="group" aria-label={`Usunąć rozmowę ${tytul}?`}>
                  <span>Usunąć na zawsze?</span>
                  <button type="button" className="danger" onClick={() => remove(id)} disabled={deleting}>
                    {deleting ? "Usuwam…" : "Tak, usuń"}
                  </button>
                  <button type="button" onClick={() => setAsking(null)} disabled={deleting}>
                    Anuluj
                  </button>
                </div>
              ) : (
                <button type="button" onClick={() => setAsking(id)} disabled={deleting} aria-label={`Usuń rozmowę ${tytul}`}>
                  Usuń
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
