# Elektronika od podstaw

[![Deploy to GitHub Pages](https://github.com/Markucjusz/elektronika-arduino/actions/workflows/pages.yml/badge.svg)](https://github.com/Markucjusz/elektronika-arduino/actions/workflows/pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Prosty, rozwijalny serwis edukacyjny po polsku: nauka elektroniki i Arduino, mini-encyklopedia komponentów, kalkulatory oraz instrukcje projektów uporządkowane według poziomu trudności.

**Strona publikowana:** https://markucjusz.github.io/elektronika-arduino/

## Uruchomienie

Otwórz `index.html` w przeglądarce. Strona nie wymaga instalowania zależności ani usługi zewnętrznej.

Do lokalnego uruchomienia z serwerem HTTP:

```bash
python3 -m http.server 4173
```

Następnie otwórz `http://localhost:4173`.

## Zawartość

- Ścieżka nauki od podstaw elektroniki do projektowania własnych układów.
- Encyklopedia: rezystor, LED, kondensator, dioda, tranzystor i przycisk.
- Kalkulatory prawa Ohma, rezystora LED i dzielnika napięcia.
- Projekty startowe z Arduino i bez mikrokontrolera.
- Instrukcje komponentów, kroków montażu i przykładowe szkice Arduino.
- Do wyboru typowe wartości rezystorów E12 i E24.

## Rozbudowa

Treści są rozdzielone na sekcje strony. Karty encyklopedii i projekty są opisane w `app.js`; obliczenia kalkulatorów znajdują się w `calculators.js`.

## Testy

```bash
node --check app.js
node --check calculators.js
node --test tests/*.test.js
```

## Publikacja w GitHub Pages

W ustawieniach repozytorium wybierz **Settings → Pages → Deploy from a branch**, ustaw gałąź `main` i katalog `/ (root)`, a następnie zapisz. Strona będzie dostępna pod adresem `https://markucjusz.github.io/elektronika-arduino/`.

## Bezpieczeństwo

Przed podłączeniem układu sprawdź napięcie, polaryzację i dopuszczalny prąd elementów. Kalkulatory podają wyniki teoretyczne — w praktyce uwzględnij tolerancję komponentów i sprawdź ich dokumentację. Nie eksperymentuj z napięciem sieciowym.

## Licencja

Projekt jest dostępny na licencji MIT. Szczegóły znajdują się w pliku [LICENSE](LICENSE).
