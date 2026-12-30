# Architektura

Cała gra to jeden plik `index.html`: CSS, HTML, JavaScript i obrazki zapisane jako `data:`. Nie ma etapu budowania. Z sieci ładują się three.js 0.159 i mqtt.js 5 (jsDelivr) oraz czcionki Google.

Plik ma ok. 800 KB, głównie przez obrazki. Do czytania zrób kopię bez nich:

```sh
sed 's/data:image[^"]*/IMG/g' index.html > /tmp/widok.html
```

Numery wierszy się zgadzają. Kod jest zwarty i podzielony komentarzami `// ---- nazwa ----`. Listę sekcji pokaże `grep -n '// ----' /tmp/widok.html`.

## Ziarno rundy

Plansza, tryb, postać i układ rekwizytów wynikają z jednej liczby `G.seed`, więc każda przeglądarka buduje to samo.

- Zwykła runda, `seed < 1e9`: `mapOf = seed % 8`, `modeOf = floor(seed/8) % 6`, `postOf = floor(seed/48) % 6`.
- Śledztwo, `seed` od `1e9` do `2e9`: plansza 8, tryb klasyczny, postać 6, sprawca `(seed-1e9) % 8`.
- Część trzecia, `seed >= 2e9` (`trz(seed)`): plansza 8, tryb klasyczny, postać 7. `nawi(seed)` jest prawdziwe dla obu rodzajów, dlatego sprawdzaj `trz` wcześniej.

W `build` i `atrakcje` losuj tylko przekazanym `rnd`, nigdy `Math.random()`. Inaczej gracze zobaczą różne plansze.

## Sędzia

Nie ma serwera gry. Jedna z przeglądarek jest sędzią: widoczna karta człowieka z najmniejszym identyfikatorem. Liczy stan `G`, szukającego (`bot`), boty (`boty`) i zasady (`referee`), a potem rozsyła wynik. Pozostali odbierają go jako `best`. Karta w tle oddaje tę rolę. Własny ruch (`ruszaj`) każdy liczy u siebie.

### Najważniejsze pola `G`

| Pole | Znaczenie |
|---|---|
| `ph`, `left`, `el` | Faza (`draw`, `hide`, `seek`, `over`), czas do jej końca, czas szukania w ms |
| `r`, `seed` | Numer rundy i ziarno |
| `in`, `c`, `z` | Gracze w rundzie, złapani, zamrożeni |
| `b`, `tg`, `sn` | Pozycja szukającego, kogo goni, do kiedy śpi |
| `sp`, `cel`, `ok`, `roz` | Rozwiązane kłódki, ślady lub latarnie, ile trzeba, czy komplet, rozdział |
| `tul`, `tt` | Finał z przytulaniem, także spotkanie z Peleryną |
| `uc`, `du`, `bu` | Ucieczki, duszki, ostatnie BUU |
| `od`, `dr` | Oceny odpowiedzi (numer zagadki → od -2 do 2), czas otwarcia drzwi (0: zamknięte) |
| `mo`, `fx`, `pz` | Trzymane i działające supermoce, prezenty |
| `bo`, `bp` | Boty i ich pozycje |
| `gl`, `gs`, `wy`, `kto` | Śledztwo: początek głosowania, głosy, wynik (8: udany finał części trzeciej, -3: dobra nazwa lub komplet latarni, ale zła waga), sprawca |
| `lat`, `lo` | Latarnie zapalone we wszystkich próbach części trzeciej (bity) i oceny ich odpowiedzi. `newRound` celowo tego nie zeruje |

Nowe pole dodaj w kilku miejscach: w obiekcie początkowym w `frame`, w `newRound`, w kopii `best = {…}` i w walidacji `okG`. Pominięcie któregoś daje błędy widoczne dopiero w grze na dwie osoby.

## Zagadki

Sekcja `pokój ucieczek` w kodzie. `pytania(g)` wybiera pytania z `PYT`, `ocen(q,tekst)` ocenia odpowiedź w przeglądarce gracza, a `odpowiedzi()` u sędziego przyjmuje wynik. `waga(g)` i `wynik(g)` liczą zakończenie, `kod(seed)` układa kod, `piszacy()` chroni piszących.

- **Tekst odpowiedzi nigdy nie jest wysyłany.** Do innych trafia tylko liczba od -2 do 2 (`od`), numer otwartej zagadki (`pi`) i poprawny kod (`kd`).
- Ocena to proste słowniki, bez sztucznej inteligencji. Pytanie to `[treść, dobra strona, rdzenie dobre, rdzenie złe, podpowiedź]`. Dobra strona to `t` (tak), `n` (nie) albo pusty tekst dla pytania otwartego. Słowo „nie” odwraca znaczenie kilku następnych. Rdzenie wspólne dla wszystkich pytań są w `DOBRE` i `ZLE`, a całe frazy trzeba dopisać też do `FRAZY`.
- Podpowiedź pytania otwartego musi mieć dwa przykłady w „ ”: dobry i zły. Sprawdza to test `odpowiedzi`.
- Scenki zależne od wagi: `WER` (wspomnienia), `FINW`, `PELW`, `zBoku`, `obraza`.

## Sieć

Przeglądarki łączą się przez publiczny przekaźnik MQTT `wss://broker.emqx.io:8084/mqtt`. Temat to `gra-chowany-polka-7f3a91/vN/<pokój>/<id>`.

- Zwykły link prowadzi do pokoju `glowny`, a `?pokoj=nazwa` do osobnego.
- Identyfikator jest losowy przy każdym wejściu.
- Wysyłane są imię z gry, wygląd, pozycja, postęp, hałas i głos, a od sędziego także stan rundy. **Każdy może podsłuchać przekaźnik, więc nie wysyłaj nic prywatnego.**
- Dane od innych są niezaufane. Sprawdzaj typy i zakresy (`okG`, `lc`, `okSt`, `rozd`), a tekst wstawiaj przez `textContent`.
- Odstęp między wiadomościami to co najmniej 115 ms, a wiadomość może mieć najwyżej 8192 bajty.
- **Gdy zmieniasz kształt stanu albo zasady, zwiększ numer `vN`** w `publicRoom`. Wtedy gracze ze starą, nieodświeżoną wersją nie zepsują rundy.

W kodzie została też obsługa `window.claude` z pierwszej wersji gry. Na GitHub Pages nie działa i nie przeszkadza.

## Zapis u gracza

`localStorage`: `chowany-imie`, `chowany-smak`, `chowany-cisza`, `chowany-opowiesc` (0–6), `chowany-zagadki` (bity 8 sprawców), `chowany-wersje` (wersje wspomnień 0–2), `chowany-final` (1 po części trzeciej), `chowany-sklep` (monety, zakupy, cele). Nowy klucz dopisz też w `GRY` w `gratki/konto.js`. Gracze mają tam prawdziwy postęp: nie zmieniaj nazw ani znaczenia i zawsze wczytuj z walidacją. Rzeczy ze sklepu są zapisane jako `dział.numer`, dlatego nowe dopisuj na końcu list.

## Przepisy

- **Nowa postać:** wpis w `POST` (`w` zasięg wzroku, `f` szerokość pola widzenia, `s` słuch, `v` prędkość, `we` węch) i wygląd w `boss()`. Cień i Peleryna muszą zostać poza losowaniem, więc zmień też `postOf`, numery 6 i 7 w kodzie i `slice(0,6)`.
- **Nowy tryb:** wpis w `MODES` i sprawdzenia `mode === '…'` w sędzim, ruchu i interfejsie. Dostosuj też dzielnik 48 w `postOf`.
- **Nowa plansza:** wpis w `MAPS`, układ w tablicy w `build`, zasada w `atrakcje`, komiks, miniatura i zakończenia. Strych ma na stałe numer 8, a album zakończeń mieści 24 bity, więc to większa zmiana.
- **Nowa scenka:** funkcja zwracająca `t => {…}`, która używa pomocników `k.*` (`k.M` mleczko, `k.B` Wielkie Mleczko, `k.P` produkt, `k.cam` kamera). Wyboru dokonuje `film`.
- **Nowy podejrzany:** 8 podejrzanych wyczerpuje wszystkie kombinacje 3 cech. Dziewiąty wymaga czwartej cechy i czwartego śladu.
