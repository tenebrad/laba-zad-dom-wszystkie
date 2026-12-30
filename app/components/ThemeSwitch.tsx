"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY, type Theme } from "@/lib/theme";
import Icon, { type IconName } from "./Icon";

const OPTIONS: { value: Theme; icon: IconName; label: string }[] = [
  { value: "light", icon: "sun", label: "Tryb jasny" },
  { value: "system", icon: "screen", label: "Tryb zgodny z systemem" },
  { value: "dark", icon: "moon", label: "Tryb ciemny" },
];

const CHANGE_EVENT = "zmiana-motywu";

// Aktualny motyw czytamy z atrybutu data-theme na <html>. Brak atrybutu = zgodny z systemem.
function readTheme(): Theme {
  const value = document.documentElement.getAttribute("data-theme");
  return value === "light" || value === "dark" ? value : "system";
}

function applyTheme(theme: Theme) {
  if (theme === "system") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", theme);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function saveTheme(theme: Theme) {
  try {
    if (theme === "system") localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Przeglądarka blokuje zapis (np. tryb prywatny) — motyw zadziała do odświeżenia strony.
  }
}

function subscribe(onChange: () => void) {
  // Zmiana w innej karcie przeglądarki ma zadziałać także tutaj.
  function onStorage(event: StorageEvent) {
    if (event.key !== THEME_KEY && event.key !== null) return;
    applyTheme(event.newValue === "light" || event.newValue === "dark" ? event.newValue : "system");
  }
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export default function ThemeSwitch() {
  const theme = useSyncExternalStore<Theme>(subscribe, readTheme, () => "system");

  return (
    <div className="theme-switch" role="group" aria-label="Wygląd strony">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-label={option.label}
          aria-pressed={theme === option.value}
          title={option.label}
          onClick={() => {
            saveTheme(option.value);
            applyTheme(option.value);
          }}
        >
          <Icon name={option.icon} />
        </button>
      ))}
    </div>
  );
}
