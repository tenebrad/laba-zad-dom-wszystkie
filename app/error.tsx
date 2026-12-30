"use client";

import ThemeSwitch from "./components/ThemeSwitch";

export default function PageError({ retry }: { error: unknown; retry: () => void }) {
  return <main className="app">
    <div className="card">
      <header><h1>Nie udało się wczytać strony</h1><ThemeSwitch /></header>
      <p role="alert">Sprawdź połączenie z internetem i spróbuj ponownie.</p>
      <button type="button" className="primary" onClick={retry}>Spróbuj ponownie</button>
    </div>
  </main>;
}
