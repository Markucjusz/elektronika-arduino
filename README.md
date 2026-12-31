# Elektronika Lab

[![Deploy to GitHub Pages](https://github.com/Markucjusz/elektronika-arduino/actions/workflows/pages.yml/badge.svg)](https://github.com/Markucjusz/elektronika-arduino/actions/workflows/pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Praktyczna platforma edukacyjna po polsku do nauki elektroniki i Arduino. Łączy krótkie lekcje, mini-encyklopedię komponentów, kalkulatory i projekty krok po kroku.

## Uruchomienie

Otwórz `index.html` w nowoczesnej przeglądarce. Projekt nie wymaga instalowania zależności ani backendu. Możesz też uruchomić lokalny serwer:

```bash
python3 -m http.server 4173
```

Następnie otwórz `http://localhost:4173`.

## Struktura platformy

- **Ścieżka nauki** — cztery ścieżki: podstawy elektroniki, Arduino, komponenty i projektowanie układów.
- **Materiały edukacyjne** — cztery ścieżki z lekcjami otwieranymi bezpośrednio z programu nauki.
- **Encyklopedia** — rozbudowywany katalog komponentów, czujników, modułów i mikrokontrolerów.
- **Kalkulatory** — prawo Ohma, rezystor LED i dzielnik napięcia.
- **Projekty** — podział na kategorie tematyczne.
- **Dekoder rezystora** — interaktywny odczyt kodu 4- i 5-paskowego.
- **Postęp nauki** — lokalny zapis ukończonych lekcji w `localStorage`, z migracją wcześniejszego postępu.
- **Szeregi rezystorów** — dobór typowych wartości E12 i E24 w kalkulatorze LED.

## Prywatność i dane

Platforma działa bez konta i backendu. Status ukończenia lekcji jest przechowywany wyłącznie w pamięci lokalnej przeglądarki. Wyczyszczenie danych witryny może usunąć zapisany postęp.

## Technologie

Vanilla HTML, CSS i JavaScript. Grafika interfejsu i schematy są tworzone jako wektorowe SVG/CSS — bez zewnętrznych bibliotek i zewnętrznych zasobów graficznych.

## Testy

```bash
node --check app.js
node --check calculators.js
node --test tests/*.test.js
```

## Bezpieczeństwo

Kalkulatory pokazują wyniki teoretyczne. Przed montażem sprawdź dokumentację komponentów, tolerancję, dopuszczalne napięcie, prąd i moc. Pracuj na niskich napięciach; nie eksperymentuj z napięciem sieciowym.

## Publikacja

Po zatwierdzeniu zmian ustaw GitHub Pages na gałąź `main`, katalog `/ (root)`. Adres projektu: https://markucjusz.github.io/elektronika-arduino/

## Licencja

Projekt jest dostępny na licencji MIT. Szczegóły znajdują się w pliku [LICENSE](LICENSE).
