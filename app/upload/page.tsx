import { AppFrame } from "@/app/components/Scene";
import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { NO_ACCESS, isAdmin } from "@/lib/admin";
import { MAX_CONTENT, MAX_TITLE } from "@/lib/knowledge";
import { isDatabaseConfigured } from "@/lib/supabase";
import { getAuth } from "@/lib/supabase-server";
import UploadForm from "../components/UploadForm";
import UserMenu from "../components/UserMenu";

// Baza wiedzy: wklejasz tekst dokumentu, a serwer dzieli go na fragmenty
// i zapisuje każdy razem z embeddingiem (endpoint app/api/upload/route.ts).
// Baza wiedzy jest wspólna dla wszystkich zalogowanych osób, dlatego dokumenty dodaje
// tylko administrator (e-mail z listy ADMIN_EMAILS). Pozostali widzą „Brak dostępu”.

export const metadata = { title: "Baza wiedzy" };

export default function UploadPage() {
  return (
    <AppFrame>
      {/* Zalogowaną osobę znamy dopiero przy wejściu na stronę, dlatego ta część jest w Suspense. */}
      <Suspense fallback={<p role="status" className="muted">Ładowanie…</p>}>
        <Gate />
      </Suspense>
    </AppFrame>
  );
}

// Najpierw sprawdzamy, kto jest zalogowany. Bez tego przenosimy na /login.
async function Gate() {
  const auth = await getAuth();
  if (!auth) redirect("/login");
  const { email, name, avatarUrl } = auth.user;

  return (
    <div className="card">
      <header>
        <h1>Baza wiedzy</h1>
        <nav className="nav">
          <Link href="/">← Wróć do czatu</Link>
          <UserMenu user={{ email, name, avatarUrl }} />
        </nav>
      </header>

      {isAdmin(auth.user) ? (
        <>
          {!isDatabaseConfigured() && <p className="notice">Baza wiedzy jest chwilowo niedostępna. Spróbuj ponownie później.</p>}
          <UploadForm maxTitle={MAX_TITLE} maxContent={MAX_CONTENT} />
        </>
      ) : (
        <p className="error">{NO_ACCESS}. Dokumenty do bazy wiedzy może dodawać tylko administrator.</p>
      )}
    </div>
  );
}
