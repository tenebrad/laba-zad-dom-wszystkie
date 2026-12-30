import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { loadConversation, parseConversationId, type LoadedConversation } from "@/lib/conversations";
import { isAdmin } from "@/lib/admin";
import { welcome, BOT_NAME, IMAGE_SUGGESTIONS } from "@/lib/persona";
import { DATABASE_ERROR } from "@/lib/supabase";
import { getAuth } from "@/lib/supabase-server";
import { loadProfile } from "@/lib/profile";
import { randomPlaces } from "@/lib/losowanie";
import Chat from "./components/Chat";

// Serwer sprawdza, kto jest zalogowany, i pokazuje czat z ostatnią rozmową tej osoby.
async function Gate({ searchParams }: PageProps<"/">) {
  await connection(); // ta część strony powstaje przy każdym wejściu, nie podczas budowania
  // Najpierw logowanie. Bez niego nie czytamy niczego z bazy — przenosimy na /login.
  const auth = await getAuth();
  if (!auth) redirect("/login");

  // Wczytujemy ostatnią rozmowę zalogowanej osoby — dzięki temu jest na ekranie także po odświeżeniu strony.
  // Czytamy jej klientem (auth.db), więc RLS oddaje tylko jej rozmowy.
  // Gdy baza nie odpowiada, czat działa dalej i pokazuje komunikat.
  let last: LoadedConversation = { conversationId: null, messages: [] };
  let databaseNotice = "";
  const params = await searchParams;
  const requested = params.rozmowa === undefined ? undefined : parseConversationId(params.rozmowa);
  try {
    if (params.nowa !== "1") {
      if (requested !== null) last = await loadConversation(auth.db, requested);
      if (requested !== undefined && !last.conversationId) {
        databaseNotice = "Ta rozmowa jest niedostępna. Wybierz inną z historii lub rozpocznij nową.";
      }
    }
  } catch (error) {
    console.error("Nie udało się wczytać rozmowy:", error);
    databaseNotice = DATABASE_ERROR;
  }
  const profile = await loadProfile(auth).catch(() => null);
  const cities = (await randomPlaces()).map(({ id, city, season }) => ({ id, city, season }));
  const { email, name, avatarUrl } = auth.user;

  return (
    <Chat
      key={last.conversationId ?? "new"}
      botName={BOT_NAME}
      intro={welcome(profile?.name, name)}
      cities={cities}
      imageSuggestions={IMAGE_SUGGESTIONS}
      initialConversationId={last.conversationId}
      initialMessages={last.messages}
      databaseNotice={databaseNotice}
      user={{ email, name, avatarUrl }}
      isAdmin={isAdmin(auth.user)}
    />
  );
}

export default function Home(props: PageProps<"/">) {
  return (
    <main className="app">
      <Suspense fallback={<p className="muted">Ładowanie…</p>}>
        <Gate {...props} />
      </Suspense>
    </main>
  );
}
