"use client";

import { useState, useEffect } from "react";
import ThemeSwitch from "../components/ThemeSwitch";
import Coast from "../components/Coast";
import Slogan from "../components/Slogan";
import s from "../components/Landing.module.css";

const url = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const scenes = [
  { start: 0, end: 3, text: <>Masz wolne po sesji, ale <em>mało kasy na wyjazd?</em></> },
  { start: 3, end: 5.3, text: <>Travello znajdzie <em>lot i nocleg.</em></> },
  { start: 5.3, end: 7.6, text: <>Sprawdzi <em>oferty last minute.</em></> },
  { start: 7.6, end: 10, text: <>Ułoży <em>plan zwiedzania</em> na Twoją kieszeń.</> },
  { start: 10, end: 15, text: <><strong>Travello</strong><Slogan />{url && <small>{url}</small>}</> },
];

export default function Reel() {
  const [play, setPlay] = useState(0);
  useEffect(() => {
    function replay(event: KeyboardEvent) {
      if (!event.ctrlKey && !event.metaKey && !event.altKey && !event.repeat && event.key.toLowerCase() === "r") {
        setPlay(n => n + 1);
      }
    }
    window.addEventListener("keydown", replay);
    return () => window.removeEventListener("keydown", replay);
  }, []);
  return <main className={s.player}>
    <h1 className={s.reader}>Travello – Wyskocz gdzieś po zajęciach</h1>
    <div className={s.reelTheme}><ThemeSwitch /></div>
    <button className={s.film} type="button" onClick={() => setPlay(n => n + 1)} aria-label="Odtwórz rolkę Travello ponownie">
      <span key={play} className={s.track}>
        <span className={s.pan}><Coast /></span>
        {scenes.map(({start,end,text},index) =>
          <span key={start} className={s.slide} style={{animationDelay:start+"s",animationDuration:(end-start)+"s"}}>
            {index > 0 && index < 4 && <b>0{index}</b>}
            {text}
          </span>
        )}
      </span>
    </button>
  </main>;
}
