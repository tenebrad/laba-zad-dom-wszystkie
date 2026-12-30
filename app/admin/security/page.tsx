import { AccessDenied, AdminFrame, Panel } from "@/app/admin/Panel";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { canManage } from "@/lib/admin";
import { listLimitEventsSince, listSecurityEvents, type SecurityEvent } from "@/lib/security-events";
import { isDatabaseConfigured } from "@/lib/supabase";
import { getAuth } from "@/lib/supabase-server";
import { dailyTokenLimit, hourlyLimit, usageSince, warsawDay, type UserUsage } from "@/lib/usage";

// Panel bezpieczeństwa: logi (50 ostatnich blokad), alerty (kto dziś przekroczył limit)
// i top użytkowników według tokenów zużytych dziś. Tylko dla administratora (ADMIN_EMAILS).
// Dane czyta serwer kluczem secret — dopiero po sprawdzeniu logowania i roli.

export const metadata = { title: "Bezpieczeństwo" };

export default function SecurityPage() {
  return (
    <AdminFrame>
      {/* Zalogowaną osobę znamy dopiero przy wejściu na stronę, dlatego ta część jest w Suspense. */}
      <Suspense fallback={<p role="status" className="muted">Ładowanie…</p>}>
        <Gate />
      </Suspense>
    </AdminFrame>
  );
}

function when(iso: string): string {
  return new Date(iso).toLocaleString("pl-PL", { timeZone: "Europe/Warsaw", dateStyle: "short", timeStyle: "medium" });
}

const TOP_USERS = 10;

async function Gate() {
  // 1. Logowanie. Bez niego — /login.
  const auth = await getAuth();
  if (!auth) redirect("/login");
  if (!(await canManage(auth))) return <AccessDenied />;

  // Dopiero teraz dane.
  const day = warsawDay();
  let events: SecurityEvent[] = [];
  let limitEvents: SecurityEvent[] = [];
  let usage: UserUsage[] = [];
  let problem = "";
  if (!isDatabaseConfigured()) problem = "Panel nie ma połączenia z bazą. Sprawdź konfigurację serwera.";
  else {
    try {
      [events, limitEvents, usage] = await Promise.all([
        listSecurityEvents(50),
        listLimitEventsSince(day.start),
        usageSince(day.start),
      ]);
    } catch (error) {
      console.error("Panel bezpieczeństwa — błąd bazy:", error instanceof Error ? error.message : error);
      problem =
        "Nie udało się wczytać zdarzeń i limitów. Odśwież stronę za chwilę.";
    }
  }

  if (problem) return <Panel active="security" user={auth.user}><p className="error">{problem}</p></Panel>;

  // Alerty: jedna pozycja na osobę i rodzaj limitu przekroczonego dziś.
  const alerts = new Map<string, { email: string; kind: string; count: number; last: string }>();
  for (const event of limitEvents) {
    const key = `${event.user_id ?? event.user_email}|${event.kind}`;
    const alert = alerts.get(key);
    if (alert) alert.count += 1;
    else alerts.set(key, { email: event.user_email ?? "(konto usunięte)", kind: event.kind, count: 1, last: event.created_at });
  }

  return (
    <Panel active="security" user={auth.user}>
      <p className="muted">
        Limity: {hourlyLimit()} wywołań na godzinę i {dailyTokenLimit()} tokenów dziennie na osobę. Dzień liczymy od
        północy czasu polskiego (dzisiejszy zaczął się {when(day.start.toISOString())}).
      </p>

      <section>
        <h2>Alerty — kto dziś przekroczył limit</h2>
        {alerts.size === 0 ? (
          <p className="muted">Dziś nikt nie przekroczył limitu.</p>
        ) : (
          <div className="table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Konto</th>
                  <th>Limit</th>
                  <th>Ile razy odmówiono</th>
                  <th>Ostatnio</th>
                </tr>
              </thead>
              <tbody>
                {[...alerts.values()].map((alert) => (
                  <tr key={`${alert.email}|${alert.kind}`}>
                    <td>{alert.email}</td>
                    <td>{alert.kind}</td>
                    <td>{alert.count}</td>
                    <td>{when(alert.last)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section>
        <h2>Top użytkowników — tokeny zużyte dziś</h2>
        {usage.length === 0 ? (
          <p className="muted">Dziś nikt jeszcze nie wywołał modelu.</p>
        ) : (
          <div className="table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Konto</th>
                  <th>Wywołania</th>
                  <th>Tokeny wejściowe</th>
                  <th>Tokeny wyjściowe</th>
                  <th>Razem</th>
                  <th>Pozostało tokenów dziś</th>
                </tr>
              </thead>
              <tbody>
                {usage.slice(0, TOP_USERS).map((user) => (
                  <tr key={user.userId}>
                    <td>{user.email || user.userId}</td>
                    <td>{user.calls}</td>
                    <td>{user.inputTokens}</td>
                    <td>{user.outputTokens}</td>
                    <td>
                      <strong>{user.tokens}</strong>
                    </td>
                    <td>{Math.max(0, dailyTokenLimit() - user.tokens)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section>
        <h2>Logi — 50 ostatnich zdarzeń</h2>
        {events.length === 0 ? (
          <p className="muted">Nie ma jeszcze zdarzeń.</p>
        ) : (
          <div className="table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Czas (PL)</th>
                  <th>Konto</th>
                  <th>Rodzaj</th>
                  <th>Powód</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr key={event.id}>
                    <td>{when(event.created_at)}</td>
                    <td>{event.user_email ?? "(konto usunięte)"}</td>
                    <td>{event.kind}</td>
                    <td>{event.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </Panel>
  );
}
