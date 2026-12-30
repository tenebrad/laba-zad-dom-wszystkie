import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AccessDenied, AdminFrame, Panel, MissingCounts } from "@/app/admin/Panel";
import { getAuth } from "@/lib/supabase-server";
import { canManage } from "@/lib/admin";
import { dashboardStats } from "@/lib/admin-stats";
import Charts from "@/app/admin/dashboard/Charts";

export const metadata = { title: "Przegląd" };

export default function Dashboard(props: PageProps<"/admin/dashboard">) {
  return <AdminFrame><Suspense fallback={<p role="status">Ładowanie przeglądu…</p>}><Gate {...props} /></Suspense></AdminFrame>;
}

async function Gate(props: PageProps<"/admin/dashboard">) {
  const auth = await getAuth();
  if (!auth) redirect("/login");
  if (!(await canManage(auth))) return <AccessDenied />;
  const length = (await props.searchParams).dni === "30" ? 30 : 7;
  const stats = await dashboardStats(length).catch(() => null);
  return <Panel user={auth.user} active="dashboard">
    <div className="period-row">
      <p className="muted">Ostatnie {length} dni do dziś · czas polski</p>
      <nav className="period-switch" aria-label="Zakres statystyk">
        {[7, 30].map(days => <a key={days} href={`/admin/dashboard?dni=${days}`}
          aria-current={length === days ? "page" : undefined}>{days} dni</a>)}
      </nav>
    </div>
    {stats ? <>
      {stats.totals.conversations === null && <MissingCounts />}
      <Charts {...stats} />
    </> : <p className="error">Nie udało się pobrać statystyk. Sprawdź dostęp do Supabase i odśwież stronę.</p>}
  </Panel>;
}
