import type { UIMessage } from "ai";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { AgentMetadata } from "@/lib/tools";

// ============================================================
// ZAPIS I ODCZYT ROZMÓW.
// Tabela conversations: jedna rozmowa = jeden wiersz (id, created_at, title).
// Tabela messages: jedna wiadomość = jeden wiersz (conversation_id, role, content).
// Każda funkcja dostaje „db” — klienta zalogowanej osoby (getAuth() z lib/supabase-server.ts).
// Dzięki temu bazy pilnuje RLS: każdy czyta i zapisuje tylko swoje wiersze.
// Kolumnę user_id wypełnia sama baza (domyślnie auth.uid()) — nie wysyłamy jej z aplikacji.
// Każda funkcja zgłasza błąd (throw), gdy baza odmówi — obsługuje go ten, kto ją wywołał.
// ============================================================

const TITLE_LENGTH = 60;

// Tekst wiadomości do zapisania w bazie. Obrazów nie zapisujemy —
// zamiast zdjęcia od użytkownika i obrazu od agenta wstawiamy dopisek „[obraz]”.
export function messageText(message: UIMessage): string {
  const pieces: string[] = [];
  for (const part of message.parts) {
    if (part.type === "text" && part.text.trim()) pieces.push(part.text.trim());
    if (part.type === "file") pieces.push("[obraz]");
    if (part.type === "tool-generujObraz" && part.state === "output-available") pieces.push("[obraz]");
  }
  return pieces.join("\n");
}

// Nowa rozmowa. Tytuł to początek pierwszej wiadomości. Zwraca numer (id) rozmowy.
export async function createConversation(db: SupabaseClient, firstMessage: string): Promise<number> {
  const title = conversationTitle(firstMessage);
  const { data, error } = await db.from("conversations").insert({ title }).select("id").single();
  if (error) throw new Error(error.message);
  return data.id;
}

// Zapisuje jedną wymianę: wiadomość użytkownika i gotową odpowiedź agenta.
// Oba wiersze idą w jednym zapytaniu, więc trafiają do bazy razem i w dobrej kolejności.
export async function saveExchange(db: SupabaseClient, conversationId: number, userText: string, assistantText: string) {
  const { error } = await db
    .from("messages")
    .insert([
      { conversation_id: conversationId, role: "user", content: userText },
      { conversation_id: conversationId, role: "assistant", content: assistantText },
    ]);
  if (error) throw new Error(error.message);
}

export type LoadedConversation = {
  conversationId: number | null; // null = nie ma jeszcze żadnej rozmowy
  messages: UIMessage<AgentMetadata>[];
};

export function parseConversationId(value: unknown): number | null {
  if (typeof value !== "string" || !/^[1-9]\d*$/.test(value)) return null;
  const id = Number(value);
  return Number.isSafeInteger(id) ? id : null;
}

// Formularz planera zaczyna każdą wiadomość tak samo. W tytule pokazujemy kierunek i datę.
export function conversationTitle(text: string): string {
  const destination = text.match(/• Kierunek: ([^•]+)/)?.[1]?.trim();
  const date = text.match(/• Termin: ([^•]+)/)?.[1]?.trim();
  const label = destination ? [destination, date].filter(Boolean).join(" · ") : text;
  return label.trim().replace(/\s+/g, " ").slice(0, TITLE_LENGTH) || "Nowa rozmowa";
}

export type Conversation = { id: number; tytul: string; liczba: number; data: string };

export async function listConversations(db: SupabaseClient): Promise<Conversation[]> {
  const list = [];
  const size = 200;
  for (let offset = 0; ; offset += size) {
    const { data, error } = await db.from("conversations")
      .select("id, title, created_at, messages(count), ostatnia:messages(created_at), pierwsza:messages(content)")
      .order("id", { ascending: false })
      .order("id", { referencedTable: "ostatnia", ascending: false })
      .limit(1, { referencedTable: "ostatnia" })
      .order("id", { referencedTable: "pierwsza", ascending: true })
      .limit(1, { referencedTable: "pierwsza" })
      .range(offset, offset + size - 1);
    if (error) throw new Error(error.message);
    for (const row of data) {
      const liczba = row.messages[0]?.count ?? 0;
      if (!liczba) continue;
      const title = row.title?.startsWith("Zaplanuj wyjazd dzień po dniu.") ? row.pierwsza[0]?.content : row.title;
      const time = new Date(row.ostatnia[0]?.created_at ?? row.created_at);
      list.push({ id: Number(row.id), tytul: conversationTitle(title || ""), liczba, time });
    }
    if (data.length < size) break;
  }
  return list.sort((a,b) => +b.time - +a.time).map(({time, ...item}) => ({
    ...item, data: time.toLocaleString("pl-PL", { timeZone: "Europe/Warsaw", dateStyle: "long", timeStyle: "short" }),
  }));
}

export async function deleteConversation(db: SupabaseClient, id: number): Promise<boolean> {
  // RLS ogranicza operację do właściciela, a klucz obcy usuwa powiązane wiadomości.
  const { data, error } = await db.from("conversations").delete().eq("id", id).select("id").maybeSingle();
  if (error) throw new Error(error.message);
  return !!data;
}

export async function hasConversation(db: SupabaseClient, id: number): Promise<boolean> {
  const { data, error } = await db.from("conversations").select("id").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return !!data;
}

export async function loadConversation(db: SupabaseClient, id?: number): Promise<LoadedConversation> {
  const query = db.from("conversations").select("id");
  const last = await (id === undefined ? query.order("id", { ascending: false }).limit(1) : query.eq("id", id)).maybeSingle();
  if (last.error) throw new Error(last.error.message);
  if (!last.data) return { conversationId: null, messages: [] };

  const conversationId: number = last.data.id;
  const messages: UIMessage<AgentMetadata>[] = [];
  const pageSize = 500;
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await db
      .from("messages")
      .select("id, role, content")
      .eq("conversation_id", conversationId)
      .order("id", { ascending: true })
      .range(offset, offset + pageSize - 1);
    if (error) throw new Error(error.message);
    for (const row of data) {
      if (!row.content) continue;
      messages.push({
        id: `db-${row.id}`,
        role: row.role === "user" ? "user" : "assistant",
        parts: [{ type: "text", text: row.content }],
      });
    }
    if (data.length < pageSize) break;
  }
  return { conversationId, messages };
}
