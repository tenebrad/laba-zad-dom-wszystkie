# Plan podróży

[Otwórz aplikację](https://laba-zad-dom-wszystkie.vercel.app/)

Plan podróży to asystent AI, który pomaga zaplanować trasę, porównać opcje transportu i obliczyć dzienny budżet wyjazdu. Użytkownik może wrócić do zapisanej rozmowy, sprawdzić pogodę i kursy walut oraz przejrzeć aktualne promocje.

Aplikacja działa na Vercelu i korzysta z Next.js, AI SDK oraz OpenRoutera. Supabase obsługuje logowanie i przechowuje dane. Reguły dostępu (RLS) oddzielają prywatne rozmowy użytkowników, a pgvector pozwala asystentowi wyszukiwać i cytować fragmenty wspólnej bazy wiedzy.

## Zadania domowe i wyniki testów

| Zadanie | Testy zakończone powodzeniem |
| --- | --- |
| 6. Własna baza wiedzy RAG | ✅ Import fikcyjnej oferty, podział tekstu, tworzenie embeddingów, wyszukiwanie wektorowe, cytowanie źródła i odpowiedź przy braku danych. |
| 7. Logowanie i prywatne dane | ✅ Logowanie e-mailem i hasłem, wylogowanie, przekierowanie do Google, izolacja danych dwóch kont i powitanie po imieniu. |
| 8. Misja biznesowa | ✅ Klasyfikacja pięciu fikcyjnych e-maili, priorytety i szkice odpowiedzi, raport ze źródłami, porównanie trzech firm z rekomendacją oraz misja „Budżet wyjazdu”. |
| 9. Automatyczna praca agenta | ✅ Ręczne uruchomienie porannego raportu na Vercelu, zapis i historia raportów, kontrola dostępu do webhooka oraz obsługa powtórzeń i błędów. |
| 10. Bezpieczeństwo i koszty | ✅ Symulacje prób przemycenia poleceń, ujawnienia instrukcji i wycieku danych, walidacja wejścia, filtr wyjścia, limity godzinowe i dzienne oraz panel bezpieczeństwa. |

Pełny powrót z Google ze zdjęciem profilowym oraz automatyczne uruchomienie raportu z harmonogramu Vercel pozostają niepotwierdzone.

## Materiały do zadań

Szczegółowe wyniki testów i opisy zmian znajdują się w plikach `raport.md` w folderach od `zadanie domowe nr 6` do `zadanie domowe nr 10`. Pliki ze zrzutami ekranu zostały wgrane na platformę Laba.
