# Testy

Potrzebny jest Node 22 lub nowszy i Chromium. Nie ma pakietów do zainstalowania. Przeglądarka jest szukana w zmiennej `CHROME`, w plikach Playwrighta i wśród programów systemowych. Jeśli jej nie ma:

```sh
npx playwright install chromium-headless-shell
```

| Polecenie | Co sprawdza | Sieć |
|---|---|---|
| `node tests/skladnia.mjs` | Składnię kodu i brak prywatnych danych | nie |
| `node tests/odpowiedzi.mjs` | Ocenę wpisywanych odpowiedzi, wagę i kody | tak* |
| `node tests/pokoj.mjs` | Pokój ucieczek jednym graczem: kłódki, kod, drzwi, zakończenia i wszystkie scenki zależne od wagi | tak* |
| `node tests/boty.mjs` | 72 zwykłe rundy: czy się kończą, czy drzwi są dostępne i czy boty nie wypadają z planszy | tak* |
| `node tests/boty.mjs cien` | To samo dla 72 śledztw | tak* |
| `node tests/boty.mjs latarnie` | To samo dla 72 prób części trzeciej | tak* |
| `node tests/latarnie.mjs` | Przejście części trzeciej jednym graczem, ze zrzutami | tak* |
| `node tests/ekrany.mjs` | Przejście śledztwa jednym graczem, ze zrzutami w `tests/zrzuty/` | tak* |
| `node tests/siec.mjs` | Dwoje graczy: finał, porwanie, ślad, głosowanie, zwykła runda z kodem, latarnie | tak, z MQTT |
| `node tests/zywo.mjs <adres> [sekundy] [postęp]` | Opublikowaną stronę z dwojgiem graczy chodzących losowo | tak, z MQTT |

\* Gra pobiera three.js z jsDelivr. Testy sieciowe łączą się też z `broker.emqx.io:8084`. W środowisku z ograniczoną siecią trzeba te adresy odblokować.

Testy nie zmieniają `index.html`. `tests/lib.mjs` serwuje kopię z dodanym w locie obiektem `DBG`, który daje dostęp do stanu gry. **`DBG` nie może trafić do opublikowanego pliku.** Testy sieciowe używają losowych pokoi `test-…`. Nigdy nie testuj w pokoju `glowny`, bo tam grają ludzie.

## Po zmianie

1. `skladnia`, `odpowiedzi` i trzy warianty `boty`.
2. Po zmianie wyglądu obejrzyj zrzuty: komputer (1000×620), telefon (375×667) i telefon poziomo (740×360). Sprawdź, czy tekst się mieści i nic nie zasłania przycisków.
3. Po zmianie stanu, zasad lub sieci uruchom `siec`.
4. Po publikacji uruchom `zywo`.

Liczby z symulacji (ile botów uciekło, kiedy zaczęło się głosowanie) pomagają ocenić trudność, ale sterowany testem gracz jest prosty i nie zastąpi człowieka.
