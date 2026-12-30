// Zachowaj podpowiedzi o limitach i walidacji. Szczegóły konfiguracji nie pomagają użytkownikowi.
export function displayError(message: string) {
  return /OPENROUTER_|SUPABASE_|\.env\.local|SQL Editor|baza\.sql|api_usage/i.test(message)
    ? "Ta funkcja jest chwilowo niedostępna. Spróbuj ponownie później."
    : message;
}
