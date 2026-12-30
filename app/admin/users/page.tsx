import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AccessDenied, AdminFrame, Panel, MissingCounts } from "@/app/admin/Panel";
import { getAuth } from "@/lib/supabase-server";
import { canManage } from "@/lib/admin";
import { userStats } from "@/lib/admin-stats";
import Accounts from "@/app/admin/users/Accounts";

export const metadata = { title: "Użytkownicy" };

export default function Users() {
  return <AdminFrame><Suspense fallback={<p role="status">Ładowanie kont…</p>}><Gate /></Suspense></AdminFrame>;
}

async function Gate() {
  const auth = await getAuth();
  if (!auth) redirect("/login");
  if (!(await canManage(auth))) return <AccessDenied />;
  const stats = await userStats(auth.user.id).catch(() => null);
  return <Panel user={auth.user} active="users">
    {stats ? <>
      {stats.missingCounts && <MissingCounts />}
      <p className="muted">Rozmowy i zablokowane próby obejmują całą historię konta. Dni liczymy od północy czasu polskiego.</p>
      <Accounts rows={stats.rows}/>
    </> : <p className="error">Nie udało się pobrać kont i statystyk. Sprawdź dostęp do Supabase i odśwież stronę.</p>}
  </Panel>;
}
