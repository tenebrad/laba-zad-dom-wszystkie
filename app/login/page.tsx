import { AppFrame } from "@/app/components/Scene";
import { Suspense } from "react";
import { BOT_NAME } from "@/lib/persona";
import LoginForm from "../components/LoginForm";

// Formularz logowania i rejestracji.
// Zalogowaną osobę plik proxy.ts od razu przenosi stąd do czatu.
export const metadata = { title: "Logowanie" };

export default function LoginPage() {
  return (
    <AppFrame>
      {/* Formularz czyta adres strony (np. /login?blad=google), dlatego jest w Suspense. */}
      <Suspense fallback={<p role="status" className="muted">Ładowanie…</p>}>
        <LoginForm botName={BOT_NAME} />
      </Suspense>
    </AppFrame>
  );
}
