import "server-only";
import { fetchDeals, selectDeals, type Deal } from "@/lib/deals";
import { isModelConfigured } from "@/lib/model";
import { isDatabaseConfigured, supabaseAdmin } from "@/lib/supabase";

// ============================================================
// BRIEFINGI — poranne podsumowanie (cron) i reakcje na zdarzenia (webhook).
// Tabela briefings jest wspólna i nie ma user_id: harmonogram nie jest niczyim kontem.
// Zapis i odczyt: tylko serwer, połączeniem z kluczem secret (supabaseAdmin()).
// ============================================================

export type Trigger = "ręcznie" | "cron" | "webhook";

export type Briefing = {
  id: number;
  created_at: string;
  content: string;
  status: string;
  trigger_type: string;
  sources: unknown;
};

// Błąd z komunikatem, który można pokazać w odpowiedzi endpointu.
export class BriefingError extends Error {}

const COLUMNS = "id, created_at, content, status, trigger_type, sources";

// Sprawdza konfigurację, zanim cokolwiek pobierzemy albo wywołamy model.
export function assertBriefingsConfigured(): void {
  if (!isModelConfigured()) throw new BriefingError("Brak zmiennej OPENROUTER_API_KEY w konfiguracji.");
  if (!isDatabaseConfigured()) {
    throw new BriefingError("Brak zmiennej SUPABASE_URL albo SUPABASE_SECRET_KEY w konfiguracji.");
  }
}

export async function saveBriefing(content: string, trigger: Trigger, sources: unknown, status = "ok"): Promise<Briefing> {
  const { data, error } = await supabaseAdmin()
    .from("briefings")
    .insert({ content, status, trigger_type: trigger, sources })
    .select(COLUMNS)
    .single();
  if (error) {
    console.error("Zapis briefingu się nie udał:", error.message);
    throw new BriefingError(
      "Nie udało się zapisać w tabeli briefings. Sprawdź, czy tabela istnieje (baza.sql, część „Lekcja 9”).",
    );
  }
  return data as Briefing;
}

// Na stronie pokazujemy wyłącznie oferty, także przed pierwszym uruchomieniem crona.
export async function travelBriefing(): Promise<{ offers: Deal[]; cached: boolean }> {
  try {
    return { offers: await fetchDeals(), cached: false };
  } catch {
    const { data, error } = await supabaseAdmin().from("briefings")
      .select("sources").eq("sources->>kind", "travel").order("created_at", { ascending: false }).limit(1);
    if (error) throw new BriefingError("Nie udało się pobrać zapisanych promocji.");
    return { offers: selectDeals(data?.[0]?.sources?.offers), cached: true };
  }
}

export async function createMorningBriefing(trigger: Exclude<Trigger, "webhook">): Promise<Briefing> {
  const offers = await fetchDeals();
  if (!offers.length) throw new BriefingError("Brak nowych ofert z ceną w kanale Fly4free.");
  const content = offers.map(({title, url}) => `${title}\n${url}`).join("\n\n");
  return saveBriefing(content, trigger, { kind: "travel", offers });
}
