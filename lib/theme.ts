// Motyw strony: jasny, ciemny albo zgodny z ustawieniem systemu.
// Wybór zapisujemy w przeglądarce (localStorage). Kolory obu trybów są w app/globals.css.

export type Theme = "system" | "light" | "dark";

export const THEME_KEY = "motyw";

// Ten skrypt działa, zanim strona się pokaże — dzięki temu zły motyw nie mignie przy wejściu.
// Bez zapisanego wyboru nic nie ustawia i strona trzyma się ustawienia systemu.
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
