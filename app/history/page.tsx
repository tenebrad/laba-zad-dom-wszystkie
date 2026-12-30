import { AppFrame } from "@/app/components/Scene";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { listConversations } from "@/lib/conversations";
import { getAuth } from "@/lib/supabase-server";
import History from "../components/History";


async function Gate() {
  const auth = await getAuth();
  if (!auth) redirect("/login");
  const list = await listConversations(auth.db).catch(() => null);
  const { email, name, avatarUrl } = auth.user;
  return <History initial={list} user={{ email, name, avatarUrl }} />;
}

export const metadata = { title: "Historia rozmów" };

export default function HistoryPage() {
  return (
    <AppFrame>
      <Suspense fallback={<p role="status" className="muted">Wczytuję rozmowy…</p>}>
        <Gate />
      </Suspense>
    </AppFrame>
  );
}
