# Dokumentacja

„Chowany na półce” to przeglądarkowa gra 3D w chowanego dla kilku znajomych. Gracze są buteleczkami mleczka do ciała i chowają się przed Wielkim Mleczkiem. Gra działa pod adresem https://peper0.github.io/chowany-na-polce/ . Nie trzeba niczego instalować ani zakładać konta.

| Plik | Co w nim jest |
|---|---|
| [ustalenia.md](ustalenia.md) | Wymagania autora i wnioski z dotychczasowej pracy. **Przeczytaj przed każdą zmianą.** |
| [gra.md](gra.md) | Zasady gry: przebieg rundy, plansze, tryby, postacie, opowieść, sklep |
| [architektura.md](architektura.md) | Budowa `index.html`, stan rundy, sieć i przepisy na typowe zmiany |
| [testy.md](testy.md) | Uruchamianie testów i co sprawdzać po zmianie |
| [publikowanie.md](publikowanie.md) | Jak zmiana trafia do graczy i co sprawdzić przed wysłaniem |

Gdy zmieniasz zasady albo budowę gry, popraw w tym samym commicie odpowiedni dokument.

## Druga gra w tym repozytorium

Katalog `epidemia-kupy/` zawiera osobną grę „Epidemia Kupy”: https://peper0.github.io/chowany-na-polce/epidemia-kupy/ . To jeden gotowy plik, w którym jest wszystko: silnik, litery i łączenie graczy. Nie ma wspólnego kodu z „Chowanym na półce”. Nową wersję wgrywa się, podmieniając cały plik `epidemia-kupy/index.html`.

## Strona z grami „Gratki”

Katalog `gratki/` to strona z odnośnikami do wszystkich gier: https://peper0.github.io/chowany-na-polce/gratki/ . Leżą w nim też gotowe pliki czterech gier: `spakuj-to/`, `piesn-wieloryba/`, `symulator-polski/` i `ostatni-klient/`. „Chowany na półce” i „Epidemia Kupy” zostają pod swoimi adresami, a strona tylko do nich prowadzi.

- Nową wersję gry wgrywa się, podmieniając pliki w jej katalogu.
- Nowa gra na stronie to nowy katalog, obrazek 16:9 w `gratki/zdjecia/` i kafelek w `gratki/index.html`.
- Strona może się pokazywać w wyszukiwarkach. Cztery gry w jej podkatalogach mają znacznik `noindex`.
- Od grudnia do połowy marca na stronie pada śnieg. Włącza się i wyłącza sam, według daty.
