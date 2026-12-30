import "server-only";
import type { AppUser } from "@/lib/supabase-server";

// Administrator = zalogowana osoba, której e-mail jest na liście w zmiennej ADMIN_EMAILS
// (adresy po przecinku). Sprawdzamy to wyłącznie na serwerze, na podstawie sesji z getAuth().
// Pusta albo brakująca zmienna = nikt nie jest administratorem.
export function isAdmin(user: Pick<AppUser, "email">): boolean {
  const email = user.email.trim().toLowerCase();
  if (!email) return false;
  const admins = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
  return admins.includes(email);
}

export const NO_ACCESS = "Brak dostępu";

// Odpowiedź endpointu dla zalogowanej osoby, która nie jest administratorem.
export function forbidden(): Response {
  return Response.json({ error: `${NO_ACCESS}. Ta funkcja jest tylko dla administratora.` }, { status: 403 });
}

// Uprawnienia z sesji potwierdzamy aktualnym kontem, także po zmianie adresu.
export async function canManage(auth: import("@/lib/supabase-server").Auth) {
  if (!isAdmin(auth.user)) return false;
  const { data, error } = await auth.db.auth.getUser();
  const account = data.user;
  return !error && account?.id === auth.user.id && !!account.email_confirmed_at &&
    !isBanned(account) && isAdmin({ email: account.email ?? "" });
}

export function isBanned(account: { banned_until?: string }) {
  return !!account.banned_until && Date.parse(account.banned_until) > Date.now();
}
