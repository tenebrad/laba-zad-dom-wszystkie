import type { AppUser } from "@/lib/supabase-server";
import ThemeSwitch from "@/app/components/ThemeSwitch";
import UserMenu from "@/app/components/UserMenu";

const tabs = { dashboard: "Przegląd", users: "Użytkownicy", security: "Bezpieczeństwo" };

export function Panel({ active, user, children }: {
  active: keyof typeof tabs; user: AppUser; children: React.ReactNode;
}) {
  const { email, name, avatarUrl } = user;
  return <div className="card admin-panel">
    <header>
      <a className="admin-brand" href="/">Travello</a>
      <nav className="nav"><a href="/">Wróć do czatu</a><UserMenu user={{ email, name, avatarUrl }} /></nav>
    </header>
    <nav className="admin-tabs" aria-label="Panel administratora">
      {Object.entries(tabs).map(([key,label]) =>
        <a key={key} href={"/admin/" + key} aria-current={key === active ? "page" : undefined}>{label}</a>)}
    </nav>
    <h1>{tabs[active]}</h1>
    {children}
  </div>;
}

export function MissingCounts() {
  return <p className="notice">Nie udało się policzyć rozmów. Sprawdź, czy w Supabase uruchomiono skrypt admin-rozmowy.sql.</p>;
}

export function AdminFrame({ children }: { children: React.ReactNode }) {
  return <main className="app admin-frame">{children}</main>;
}

export function AccessDenied() {
  return <div className="card">
    <header><h1>Brak dostępu</h1><ThemeSwitch /></header>
    <p>Ten widok jest dostępny tylko dla administratora.</p>
    <nav className="nav"><a href="/">Wróć do czatu</a></nav>
  </div>;
}
