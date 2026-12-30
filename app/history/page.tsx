import { Suspense } from "react";
import { redirect } from "next/navigation";
import { listConversations } from "@/lib/conversations";
import { getAuth } from "@/lib/supabase-server";
import History from "../components/History";

export const metadata = { title: "Historia rozmów · Plan podróży" };

async function Gate() {
  const auth = await getAuth();
  if (!auth) redirect("/login");
  const list = await listConversations(auth.db).catch(() => null);
  const { email, name, avatarUrl } = auth.user;
  return <History initial={list} user={{ email, name, avatarUrl }} />;
}

export default function HistoryPage() {
  return (
    <main className="app">
      <Suspense fallback={<p className="muted">Wczytuję rozmowy…</p>}>
        <Gate />
      </Suspense>
    </main>
  );
}
