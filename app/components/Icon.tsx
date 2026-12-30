// Proste ikony rysowane linią. Kolor biorą z tekstu przycisku.
const ICONS = {
  sun: "M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8ZM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2",
  screen: "M3 4h18v12H3ZM12 16v4M8 20h8",
  moon: "M19 14.5A8 8 0 1 1 10 4.5a6.5 6.5 0 0 0 9 10Z",
  camera: "M3 7h4l2-3h6l2 3h4v13H3ZM12 9.5a3.7 3.7 0 1 0 0 7.4a3.7 3.7 0 0 0 0-7.4Z",
  picture: "M3 4h18v16H3ZM3 17l6-6l4 4l3-3l5 5M15.5 8.5h.01",
  scroll: "M6 3h12v15a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-1h9v1a3 3 0 0 0 3 3M6 3v14M9 7h6M9 11h6",
};

export type IconName = keyof typeof ICONS;

export default function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}
