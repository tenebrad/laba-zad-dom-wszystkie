import { AppFrame } from "@/app/components/Scene";
import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { travelBriefing, briefingHistory } from "@/lib/briefings";
import type { Deal } from "@/lib/deals";
import { getAuth } from "@/lib/supabase-server";
import UserMenu from "../components/UserMenu";

export const metadata = { title: "Promocje i raporty" };

export default function BriefingsPage() {
  return (
    <AppFrame>
      {/* Zalogowaną osobę znamy dopiero przy wejściu na stronę, dlatego ta część jest w Suspense. */}
      <Suspense fallback={<p role="status" className="muted">Ładowanie…</p>}>
        <Gate />
      </Suspense>
    </AppFrame>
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

  const history = await briefingHistory().catch(() => null);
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
        <h1>Promocje i raporty</h1>
        <nav className="nav">
          <Link href="/">← Wróć do czatu</Link>
          <UserMenu user={{ email, name, avatarUrl }} />
        </nav>
      </header>

      <p className="muted">Do trzech najnowszych ofert z Fly4free z ostatnich 72 godzin. Przed zakupem sprawdź cenę i dostępność u organizatora.</p>
      {cached && <p className="notice">{offers.length ? "Nie udało się odświeżyć ofert. Poniżej znajdziesz ostatnio zapisane promocje." : "Nie udało się pobrać promocji. Spróbuj ponownie później."}</p>}
      {!cached && !offers.length && <p className="notice">Na razie nie ma nowych ofert z ceną. Zajrzyj ponownie później.</p>}
      <ul className="briefings">
        {offers.map((offer) => (
          <li key={offer.url}>
            <p className="muted">Fly4free · <time dateTime={offer.published}>{when(offer.published)}</time></p>
            <h2>{offer.title}</h2>
            <a href={offer.url} target="_blank" rel="noopener noreferrer">Zobacz ofertę ↗</a>
          </li>
        ))}
      </ul>
      <section>
        <h2>Historia raportów</h2>
        <p className="muted">Ostatnie 20 raportów dla wszystkich zalogowanych osób. Pogoda z Open-Meteo, kursy średnie NBP.</p>
        {!history && <p className="error">Nie udało się wczytać historii.</p>}
        {history?.length === 0 && <p>Pierwszy raport pojawi się tutaj po porannej aktualizacji.</p>}
        <ul className="briefings">
          {history?.map(item => (
            <li key={item.id}>
              <p className="muted">{when(item.created_at)} · {item.trigger_type}{item.status === "partial" ? " · niepełne dane" : ""}</p>
              <p style={{whiteSpace: "pre-wrap"}}>{item.content}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
