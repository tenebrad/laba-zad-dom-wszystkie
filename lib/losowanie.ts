import { cache } from "react";
import { connection } from "next/server";
import { PLACES, SEASONS, type Place } from "@/lib/miejsca";

// Losuje po jednym mieście na każdą porę roku.
// cache() sprawia, że tło, ikony i podpisy zdjęć dostają w jednym wejściu te same miasta.
export const randomPlaces = cache(async (): Promise<Place[]> => {
  await connection(); // losujemy przy każdym wejściu, nie podczas budowania
  return SEASONS.map((season) => {
    const options = PLACES.filter((place) => place.season === season);
    return options[Math.floor(Math.random() * options.length)];
  });
});
