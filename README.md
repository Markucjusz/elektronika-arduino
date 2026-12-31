# Elektronika Lab

Praktyczna platforma edukacyjna po polsku do nauki elektroniki i Arduino. Łączy krótkie lekcje, mini-encyklopedię komponentów, kalkulatory i projekty krok po kroku.

## Uruchomienie

Otwórz `index.html` w nowoczesnej przeglądarce. Projekt nie wymaga instalowania zależności ani backendu.

## Struktura platformy

- **Ścieżka nauki** — cztery ścieżki: podstawy elektroniki, Arduino, komponenty i projektowanie układów.
- **Materiały edukacyjne** — cztery ścieżki z lekcjami otwieranymi bezpośrednio z programu nauki.
- **Encyklopedia** — rozbudowywany katalog komponentów, czujników, modułów i mikrokontrolerów.
- **Kalkulatory** — prawo Ohma, rezystor LED i dzielnik napięcia.
- **Projekty** — podział na kategorie tematyczne.
- **Dekoder rezystora** — interaktywny odczyt kodu 4- i 5-paskowego.\n- **Dekoder rezystora** — interaktywny odczyt kodu 4- i 5-paskowego.\n- **Postęp nauki** — lokalny zapis ukończonych lekcji w `localStorage`, z migracją wcześniejszego postępu.

## Prywatność i dane

Platforma działa bez konta i backendu. Status ukończenia modułów jest przechowywany wyłącznie w pamięci lokalnej przeglądarki. Wyczyszczenie danych witryny może usunąć zapisany postęp.

## Technologie

Vanilla HTML, CSS i JavaScript. Grafika interfejsu i schematy są tworzone jako wektorowe SVG/CSS — bez zewnętrznych bibliotek i zewnętrznych zasobów graficznych.

## Bezpieczeństwo

Kalkulatory pokazują wyniki teoretyczne. Przed montażem sprawdź dokumentację komponentów, tolerancję, dopuszczalne napięcie, prąd i moc. Pracuj na niskich napięciach; nie eksperymentuj z napięciem sieciowym.

## Publikacja

Po zatwierdzeniu zmian ustaw GitHub Pages na gałąź `main`, katalog `/ (root)`. Adres projektu: https://markucjusz.github.io/elektronika-arduino/
