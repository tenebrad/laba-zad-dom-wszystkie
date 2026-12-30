import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { travelBriefing } from "@/lib/briefings";
import type { Deal } from "@/lib/deals";
import { getAuth } from "@/lib/supabase-server";
import UserMenu from "../components/UserMenu";

export default function BriefingsPage() {
  return (
    <main className="app">
      {/* Zalogowaną osobę znamy dopiero przy wejściu na stronę, dlatego ta część jest w Suspense. */}
      <Suspense fallback={<p className="muted">Ładowanie…</p>}>
        <Gate />
      </Suspense>
    </main>
  );
}

function when(iso: string): string {
  return new Date(iso).toLocaleString("pl-PL", { timeZone: "Europe/Warsaw", dateStyle: "medium", timeStyle: "short" });
}

// Najpierw sprawdzamy, kto jest zalogowany. Dopiero potem serwer czyta tabelę kluczem secret.
async function Gate() {
  const auth = await getAuth();
  if (!auth) redirect("/login");
  const { email, name, avatarUrl } = auth.user;

  let offers: Deal[] = [];
  let cached = false;
  try {
    ({ offers, cached } = await travelBriefing());
  } catch {
    cached = true;
  }

  return (
    <div className="card">
      <header>
        <h1>Promocje podróżnicze</h1>
        <nav className="nav">
          <Link href="/">← Wróć do czatu</Link>
          <UserMenu user={{ email, name, avatarUrl }} />
        </nav>
      </header>

      <p className="muted">Do trzech najnowszych ofert z Fly4free z ostatnich 72 godzin. Przed zakupem sprawdź cenę i dostępność u organizatora.</p>
      {cached && <p className="notice">{offers.length ? "Kanał chwilowo niedostępny. Pokazuję zapisane promocje." : "Nie udało się pobrać promocji. Spróbuj ponownie później."}</p>}
      {!cached && !offers.length && <p className="notice">Brak nowych ofert z ceną.</p>}
      <ul className="briefings">
        {offers.map((offer) => (
          <li key={offer.url}>
            <p className="muted">Fly4free · <time dateTime={offer.published}>{when(offer.published)}</time></p>
            <h2>{offer.title}</h2>
            <a href={offer.url} target="_blank" rel="noopener noreferrer">Zobacz ofertę ↗</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
