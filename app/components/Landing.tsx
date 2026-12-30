import ThemeSwitch from "./ThemeSwitch";
import Slogan from "./Slogan";
import { TRAVEL_QUESTION } from "@/lib/example";
import Coast from "./Coast";
import Reveal from "./Reveal";
import s from "./Landing.module.css";

const features = [
  ["Lot, nocleg i coś na kolację", "Travello wyszuka loty, hotele i restauracje w wybranym miejscu."],
  ["Plan dzień po dniu", "Połączy pobliskie atrakcje w trasę i oszacuje koszty na osobę."],
  ["Wyjazd last minute", "Zapytaj o oferty na najbliższe dni lub zajrzyj do promocji z Fly4free."],
];
const steps = [
  ["Załóż konto", "Zarejestruj się lub użyj konta Google."],
  ["Wybierz kierunek", "Wybierz z listy lub wpisz własny pomysł na wyjazd."],
  ["Podaj szczegóły", "Napisz, co Ci się marzy, jaki masz budżet i kiedy ruszamy."],
];
const situations = [
  "Masz wolny weekend i żadnego pomysłu na wyjazd.",
  "Szukasz taniego noclegu na wyjazd ze znajomymi.",
  "Kończysz sesję i szukasz okazji na kilka dni.",
];
const questions = [
  ["Czy muszę coś instalować?", "Wystarczy przeglądarka i konto w Travello."],
  ["Czy Travello zarezerwuje mi lot lub hotel?", "Nie. Travello pomaga wybrać ofertę. Cenę i dostępność sprawdzasz u sprzedawcy i tam dokonujesz rezerwacji."],
  ["Kto widzi moje rozmowy?", "Historia rozmów jest przypisana do Twojego konta. Inni użytkownicy nie mają do niej dostępu."],
  ["Czy obowiązują limity?", "Tak. Ograniczamy liczbę zapytań na godzinę i ilość tekstu na dzień. Gdy osiągniesz limit, zobaczysz, kiedy możesz wrócić."],
];

function Brand() {
  return <a className={s.brand} href="#start">
    <svg aria-hidden="true" viewBox="0 0 48 48">
      <circle cx="24" cy="24" r="23" fill="var(--coral)"/>
      <path fill="var(--white)" d="M7 25l32-15-9 29-8-11 11-12-14 10z"/>
    </svg>Travello
  </a>;
}

function Start() {
  return <a className={s.start} href="/login?tryb=rejestracja">Zacznij za darmo
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>
  </a>;
}

function Typed({ text, delay }: { text: string; delay: number }) {
  let index = 0;
  return <>
    <span className={s.reader}>{text}</span>
    <span aria-hidden="true">{text.split(" ").map((word,i) => <span className={s.word} key={i}>
      {[...word].map((letter,j) => <span key={j} style={{animationDelay: delay + index++ * 29 + "ms"}}>{letter}</span>)}
      {" "}
    </span>)}</span>
  </>;
}

export default function Landing() {
  return <main className={s.page} id="start">
    <div className={s.hero}>
      <div className={s.coast}><Coast /></div>
      <nav className={s.wrap} aria-label="Nawigacja główna">
        <Brand />
        <div className={s.links}>
          <a href="#mozliwosci">Co potrafi Travello?</a>
          <a href="#kroki">Jak to działa?</a>
          <a href="#pytania">Pytania</a>
        </div>
        <ThemeSwitch />
        <a className={s.login} href="/login">Zaloguj się</a>
      </nav>
      <div className={`${s.wrap} ${s.top}`}>
        <div className={s.copy}>
          <h1><Slogan /></h1>
          <p>Powiedz, ile możesz wydać, a Travello zaplanuje Ci długi weekend z noclegiem i zwiedzaniem.</p>
          <Start />
          <a className={s.jump} href="#kroki">Jak to działa? <span aria-hidden="true">↓</span></a>
        </div>
        <div className={s.demo}>
          <span className={s.label}>Przykład</span>
          <p><Typed text={TRAVEL_QUESTION} delay={300}/></p>
          <div className={s.reply}>
            <strong>Travello</strong>
            <Typed text="Może Teneryfa? Skąd lecisz i ile chcesz wydać?" delay={1850}/>
          </div>
        </div>
      </div>
    </div>
    <Reveal>
      <section id="mozliwosci" className={`${s.wrap} ${s.features}`}>
        <div>
          <h2>Jeden plan zamiast<br/> wielu zakładek</h2>
          <p>Tani lot, ale drogi nocleg? Travello policzy koszt całego weekendu i rozpisze zwiedzanie na każdy dzień.</p>
        </div>
        <div>{features.map(([title,text],i) => <div className={s.feature} key={title}>
          <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d={[
              "M3 15l26-12-9 26-5-10-12-4zm12 4L29 3",
              "M3 7l9-4 9 4 8-4v22l-8 4-9-4-9 4zM12 3v22M21 7v22",
              "M3 14L14 3h13v13L16 27a2 2 0 0 1-3 0L3 17q-2-2 0-3zM22 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0"
            ][i]}/>
          </svg>
          <div><h3>{title}</h3><p>{text}</p></div>
        </div>)}</div>
      </section>
      <section className={s.steps} id="kroki">
        <div className={s.wrap}>
          <h2>Jak to działa?</h2>
          <ol data-sequence>{steps.map(([title,text],i) => <li key={title}><b>{i+1}</b><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </div>
      </section>
      <section className={`${s.wrap} ${s.people}`}>
        <h2>Dla kogo jest Travello?</h2>
        <ul data-sequence>
          {situations.map((text, index) => {
            const delay = index * 1500;
            return (
              <li key={text} style={{ animationDelay: delay + "ms" }}>
                <Typed text={text} delay={delay + 200} />
              </li>
            );
          })}
        </ul>
      </section>
      <section className={`${s.wrap} ${s.faq}`} id="pytania">
        <h2>Pytania i odpowiedzi</h2>
        {questions.map(([question, answer]) => <details key={question}>
          <summary>{question}</summary><p>{answer}</p>
        </details>)}
      </section>
      <section className={s.end}><h2>Dokąd ruszamy?</h2><Start /></section>
    </Reveal>
    <footer className={s.wrap}><Brand /><a href="/login">Zaloguj się</a></footer>
  </main>;
}
