"use client";

import { useState } from "react";
import CityIcon from "./CityIcon";
import type { Place } from "@/lib/miejsca";

export type Destination = Pick<Place, "id" | "city" | "season">;

export default function TripPlanner({ cities, prepare }: {
  cities: Destination[];
  prepare: (text: string) => void;
}) {
  const [destination, setDestination] = useState("");
  return (
    <form className="planner" onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const details = Array.from(data.entries())
        .filter(([, value]) => String(value).trim())
        .map(([key, value]) => key + ": " + String(value).trim());
      prepare(["Zaplanuj wyjazd dzień po dniu. Uwzględnij transport, noclegi i koszty.", ...details].join(" • "));
    }}>
      <div className="city-list">
        {cities.map(({ id, city, season }) => (
          <button key={id} type="button" className="city" aria-pressed={destination === city}
            onClick={() => setDestination(city)}>
            <CityIcon id={id} />
            <span>{city}<span className="small">{season}</span></span>
          </button>
        ))}
      </div>
      <div className="planner-fields">
        <label>Dokąd?<input name="Kierunek" value={destination} onChange={e => setDestination(e.target.value)}
          maxLength={80} required pattern=".*\S.*" placeholder="np. Lizbona" /></label>
        <label>Skąd?<input name="Wyjazd z" maxLength={80} placeholder="np. Kraków" /></label>
        <label>Termin<input name="Termin" maxLength={90} placeholder="np. 12–16 maja" /></label>
        <label>Liczba osób<input name="Liczba osób" type="number" min="1" max="100" placeholder="np. 2" /></label>
        <label>Łączny budżet (zł)<input name="Budżet grupy w PLN" type="number" min="0" placeholder="np. 3500" /></label>
        <label>Co lubisz?<input name="Zainteresowania" maxLength={200} placeholder="np. trekking, kuchnia" /></label>
      </div>
      <button type="submit">Przygotuj wiadomość ↓</button>
    </form>
  );
}
