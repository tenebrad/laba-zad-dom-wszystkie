import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { THEME_SCRIPT } from "@/lib/theme";
import "./globals.css";

// Czcionki z polskimi znakami: wyrazista do tytułów i nazw miast, prosta do całej reszty.
const bricolage = Bricolage_Grotesque({
  variable: "--font-title",
  subsets: ["latin", "latin-ext"],
});

const figtree = Figtree({
  variable: "--font-text",
  subsets: ["latin", "latin-ext"],
});

const title = "Travello – Wyskocz gdzieś po zajęciach";
const description = "Podaj budżet i termin. Travello zaproponuje lot, nocleg i plan zwiedzania na długi weekend.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000"),
  title: { default: title, template: "%s · Travello" },
  description,
  openGraph: { type: "website", locale: "pl_PL", siteName: "Travello", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: skrypt motywu może dodać data-theme, zanim React przejmie stronę.
    <html lang="pl" className={`${bricolage.variable} ${figtree.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
