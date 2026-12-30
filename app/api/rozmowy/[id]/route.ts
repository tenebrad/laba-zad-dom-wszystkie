import { getAuth, unauthorized } from "@/lib/supabase-server";
import { deleteConversation, parseConversationId } from "@/lib/conversations";

export async function DELETE(_request: Request, context: RouteContext<"/api/rozmowy/[id]">) {
  const auth = await getAuth();
  if (!auth) return unauthorized();
  const id = parseConversationId((await context.params).id);
  if (!id) return Response.json({ error: "Nieprawidłowy numer rozmowy." }, { status: 400 });
  try {
    const removed = await deleteConversation(auth.db, id);
    if (!removed) return Response.json({ error: "Rozmowa jest niedostępna." }, { status: 404 });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Nie udało się usunąć rozmowy. Spróbuj ponownie." }, { status: 503 });
  }
}
