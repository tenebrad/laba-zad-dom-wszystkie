import { Suspense } from "react";
import Image from "next/image";
import { randomPlaces } from "@/lib/losowanie";

// Tło strony: zdjęcia z Unsplash dla czterech wylosowanych miast, od wiosny do zimy.
export default async function Scene() {
  const places = await randomPlaces();
  return (
    <div className="scene" aria-hidden="true">
      {places.map(({ id, photo }) => (
        <div key={id} className="photo">
          <Image src={photo} alt="" fill sizes="max(34vw, 75vh)" loading="eager" />
        </div>
      ))}
    </div>
  );
}

export async function PhotoCredits() {
  const places = await randomPlaces();
  return (
    <footer className="credits">
      Zdjęcia z{" "}
      <a href="https://unsplash.com" target="_blank" rel="noreferrer">
        Unsplash
      </a>
      :{" "}
      {places.map(({ id, city, author, page }, index) => (
        <span key={id}>
          {index > 0 && ", "}
          {city} –{" "}
          <a href={page} target="_blank" rel="noreferrer">
            @{author}
          </a>
        </span>
      ))}
    </footer>
  );
}

// Tylko ekrany aplikacji korzystają ze zdjęć. Publiczna strona ma własną ilustrację.
export function AppFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={<div className="scene" />}><Scene /></Suspense>
      <main className="app">{children}</main>
      <Suspense><PhotoCredits /></Suspense>
    </>
  );
}
