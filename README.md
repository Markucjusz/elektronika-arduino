# Elektronika od podstaw

Prosty, rozwijalny serwis edukacyjny po polsku: nauka elektroniki i Arduino, mini-encyklopedia komponentów, kalkulatory oraz projekty uporządkowane według poziomu trudności.

## Uruchomienie

Otwórz `index.html` w przeglądarce. Strona nie wymaga instalowania zależności ani uruchamiania serwera.

## Zawartość

- Ścieżka nauki od podstaw elektroniki do projektowania własnych układów.
- Encyklopedia: rezystor, LED, kondensator, dioda, tranzystor i przycisk.
- Kalkulatory prawa Ohma, rezystora LED i dzielnika napięcia.
- Projekty startowe z Arduino i bez mikrokontrolera.

## Panel edukacyjny

Wersja rozwojowa 0.2 wprowadza lokalny panel postępów z trzema etapami wprowadzającymi. Status ukończenia jest przechowywany w `localStorage` na urządzeniu użytkownika — aplikacja nie wymaga konta ani serwera. Dane można utracić po wyczyszczeniu danych przeglądarki.

## Rozbudowa

Treści są rozdzielone na sekcje strony, a karty encyklopedii i projekty są opisane w `app.js`. Można dodawać kolejne hasła, kalkulatory i projekty bez frameworków ani usług zewnętrznych.

## Publikacja w GitHub Pages

W ustawieniach repozytorium wybierz **Settings → Pages → Deploy from a branch**, ustaw gałąź `main` i katalog `/ (root)`, a następnie zapisz. Strona będzie dostępna pod adresem `https://markucjusz.github.io/elektronika-arduino/`.

## Bezpieczeństwo

Przed podłączeniem układu sprawdź napięcie, polaryzację i dopuszczalny prąd elementów. Kalkulatory podają wyniki teoretyczne — w praktyce uwzględnij tolerancję komponentów i sprawdź ich dokumentację. Nie eksperymentuj z napięciem sieciowym.
