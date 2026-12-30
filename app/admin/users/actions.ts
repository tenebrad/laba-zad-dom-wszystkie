"use server";

import { canManage, isAdmin, isBanned, NO_ACCESS } from "@/lib/admin";
import { startAccountEvent } from "@/lib/security-events";
import { supabaseAdmin } from "@/lib/supabase";
import { getAuth } from "@/lib/supabase-server";

export async function changeStatus(id: string, block: boolean) {
  const auth = await getAuth();
  if (!auth || !(await canManage(auth))) return NO_ACCESS;
  if (typeof block !== "boolean" || typeof id !== "string" ||
      !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(id) || id === auth.user.id) {
    return "Nieprawidłowe konto lub operacja.";
  }
  try {
    const admin = supabaseAdmin().auth.admin;
    const { data, error } = await admin.getUserById(id);
    const target = data.user;
    if (error || !target || target.id !== id) return "Nie znaleziono konta.";
    if (isAdmin({ email: target.email ?? "" })) return "Konto administratora jest chronione.";
    if (isBanned(target) === block) return "Stan konta już się zmienił. Odśwież tabelę.";

    const finish = await startAccountEvent(auth.user, target.id, block);
    const result = await admin.updateUserById(target.id, { ban_duration: block ? "876000h" : "none" });
    const ok = !result.error && result.data.user?.id === target.id && isBanned(result.data.user) === block;
    try {
      await finish(ok);
    } catch {
      return "Zapisano zlecenie bez potwierdzenia wyniku. Odśwież tabelę i sprawdź stan konta.";
    }
    return ok ? null : "Supabase nie potwierdził zmiany stanu konta.";
  } catch {
    return "Nie udało się potwierdzić operacji. Odśwież tabelę i sprawdź stan konta.";
  }
}
