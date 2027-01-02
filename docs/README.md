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

Katalog `epidemia-kupy/` zawiera osobną grę „Epidemia Kupy”: https://peper0.github.io/chowany-na-polce/epidemia-kupy/ . Plik `index.html` ma w sobie silnik, litery i łączenie graczy. Obok, w `epidemia-kupy/glosy/`, leżą nagrane kwestie postaci: jeden mały plik mp3 na kwestię, pobierany dopiero wtedy, gdy jest potrzebny. Nagrania są polskimi głosami Piper. Nazwa pliku to skrót z tego, kto mówi, i z tekstu, więc po zmianie napisu trzeba nagrać tę kwestię od nowa. Bez nagrania postać mówi „bla, bla”, a napis jest zawsze. Nie ma wspólnego kodu z „Chowanym na półce”. Przy podzielonym ekranie każdy może być dowolnie daleko od reszty. Przyciąganie działa tylko po wybraniu w przerwie „Ekran: jeden wspólny”. Nową wersję wgrywa się, podmieniając cały plik `epidemia-kupy/index.html` razem z katalogiem `epidemia-kupy/glosy/`.

Pokoje w „Epidemii Kupy”: gra w pojedynkę i na jednym ekranie nie łączy się z internetem. „Graj przez internet” pokazuje listę publicznych pokoi i pole na kod. Kod to 6 losowych liter i cyfr. Prywatnego pokoju nie ma na liście. Start klika właściciel, a gdy zniknie, pokój przejmuje ktoś inny. Lista idzie przez temat `gra-epidemia-kupy-9c2e41/v14/lista/<kod>` co 1,5 s i nie jest trwała. Kto dołącza do cudzego pokoju, nie traci swojego zapisu. Nazwy pokoi i imiona w „Mydełkach” przechodzą przez ten sam filtr `zlaNazwa`, także gdy przychodzą od innych.

## Strona z grami „Gratki”

Katalog `gratki/` to strona z odnośnikami do wszystkich gier: https://peper0.github.io/chowany-na-polce/gratki/ . Leżą w nim też gotowe pliki dziesięciu gier: `mydelka/`, `spakuj-to/`, `ostatni-peron/`, `goldenki/`, `piesn-wieloryba/`, `symulator-polski/`, `ostatni-klient/`, `kupobranie/`, `echoes-of-tomorrow/` i `survival/`. „Epidemia Kupy” zostaje pod swoim adresem, a strona tylko do niej prowadzi.

W „Spakuj to!” dni mają dwa numery: miejsce na liście `POZ` i dawny numer `st`, którego trzymają się scenki i rozmowy. Spokojne dni dokłada `nowe-dni.js`. Ten sam plik ustala kolejność, cierpliwość klientów i przenosi stare zapisy (pole `dn` w zapisie). Progi typu „od którego dnia” pisz przez `D(st)`, nie liczbą. Przy zmianie plików gry podbij `?v=` w `gratki/spakuj-to/index.html`.

- Nową wersję gry wgrywa się, podmieniając pliki w jej katalogu.
- Symulator Polski: kilka zadań może być zaczętych naraz. Rozmowa z kimś nie zmienia wybranego zadania, robi to gracz strzałkami przy nazwie, Q, LB/RB albo listą. Kwestie gracza mają nagrania w dwóch wersjach (końcówki `_m` i `_k`), wybierane po postaci. Po zmianie plików gry podbij `?v=` w jej `index.html` i przy `glosy.mp3` w `gra.js`.
- Nowa gra na stronie to nowy katalog, obrazek 16:9 w `gratki/zdjecia/` i kafelek w `gratki/index.html`. Na kafelku, pod opisem, są: wiek (`wiek`, nasza podpowiedź), rodzaje gry (`met`) i „Podobna gra” (`pod2`). Uzupełnij je także dla nowej gry.
- Każda gra ma w menu przycisk „Nowa gra” (w Symulatorze „Zacznij od nowa”), który po pytaniu „na pewno” kasuje postęp. Widać go, gdy jest co kasować. Ustawienia zostają, a pusty zapis przechodzi też na konto. Dodając nowy klucz zapisu w `index.html`, dopisz go przy `nowat`.
- Strona może się pokazywać w wyszukiwarkach. Gry w jej podkatalogach też.
- Nazwa „gratki” to połączenie słów „gra” i „Natka”. Autor chce, żeby ta historia była na dole strony.
- Po zmianie `licznik.js`, `konto.js` albo `strona.js` podbij `?v=` przy skryptach w `gratki/index.html`. Inaczej przeglądarka przez 10 minut po odświeżeniu trzyma starą wersję.
- **Oznaczenia przy nicku** („Właściciel”, „Pomysł na Merdacze”) są w `gratki/konto.js` (`WLA`, `MERD`) i widać je przy koncie i w rankingach. To ozdoba, a nie zabezpieczenie: serwer jest publiczny, więc od nich nie może zależeć nic tajnego.
- **Ile osób grało łącznie:** każda przeglądarka zostawia trwałą wiadomość `bylo/<gra>/<gratki-numer>`. Strona wysyła ją ponownie dla gier, które mają zapis. Ślad idzie na oba serwery (`SERB` w `licznik.js`), z potwierdzeniem i ponawianiem. Na dole strony właściciel widzi stan obu serwerów. Do sumy liczą się też osoby, które oceniły grę (`oceny/`, ten sam numer). Sumę przy grach pokazuje `strona.js` tylko właścicielowi.
- Na dole strony jest rozwijane „Dla rodziców”. Gdy zmieni się to, co strona zapisuje albo wysyła, popraw ten tekst.
- Od grudnia do połowy marca na stronie pada śnieg. Włącza się i wyłącza sam, według daty.
- `gratki/licznik.js` liczy, ile osób teraz gra, i przenosi oceny. Korzysta z publicznego przekaźnika MQTT `broker.emqx.io`, tematy zaczynają się od `gratki-pl-5c81e4/v1/`. Każda gra, także `index.html` i `epidemia-kupy/index.html`, ma jedną linię `<script async … licznik.js data-gra="…">`. Po podmianie pliku gry trzeba ją dopisać z powrotem.
- `licznik.js` dokłada też w każdej grze krzyżyk w prawym górnym rogu, który wraca do listy gier. Przyciski gry, które stoją w tym miejscu, przesuwa styl z listy `OB`. Nowa gra z przyciskami u góry po prawej potrzebuje tam wpisu. Pliki na komputer nie ładują `licznik.js`, więc krzyżyka nie mają.
- `gratki/goldenki/` to gra „Merdacze” (dawniej „Goldenki”). Katalog, `data-gra` i klucz zapisu zostają po staremu, żeby działały stare linki, oceny i zapisy. `rasy.js` trzyma modele dziewięciu ras, golden jest w `pies.js`. Kilka osób na komputerze ma podzielony ekran i nikt nikogo nie przyciąga, na telefonie jest jeden wspólny obraz.
  - **Zabawy i miejsca**: 6 zabaw (`RODZ`) razy 12 miejsc (`MIEJ`) to 72 plansze w `PLA` (`3-plansze.js`). Zabawy: `tor` tor przeszkód, `lab` labirynt, `sko` wyspy, `uci` ucieczka, `szu` zabawa w chowanego, `owc` owce do zagrody. Stare plansze mają stare identyfikatory, bo pod nimi są zapisy graczy. **Nie zmieniaj ich.**
  - Większość plansz losuje układ przy każdym wejściu (`trasa`, `wyspy`, `kryjowki`, `pastwisko`, `labirynt`). Ręcznie ułożona plansza jest po staremu, dopóki gracz nie znajdzie na niej trzech szczeniaków, potem też się losuje.
  - Kto wpadnie do wody 4 razy w tym samym miejscu, trafia na drugą stronę (`pomoc` w `5-gra.js`).
  - Nowe miejsce to wpis w `TEM` i wygląd rzeczy w `4-wyglad.js` (`WYG`). Czego tam nie ma, wygląda jak w ogrodzie.
  - `st.sz` liczy każdego znalezionego szczeniaka, także przy powtórkach, i z tego są odznaki na 100 i 1000. Z niego są też ubranka (`ileU`).
  - `2-ubrania.js` to ubranka. `UBR` ma ich progi (od 3 do 200 szczeniaków), `STR` wygląd kostiumów, a `mia(rasa)` wymiary psa, więc strój pasuje na każdą rasę.
  - `4-pianino.js` to klawisze w miejscu „Muzyka”. Wierzch białych jest na wysokości 0, a podłoga wokół leży niżej (`S.gy`), więc fizyka się nie zmienia. `CDUR` i `CZAR` dają dźwięki jak na prawdziwym pianinie.
- `gratki/mydelka/` to „Mydełka w chowanego”: ta sama zabawa co „Chowany na półce”, ale z własnymi postaciami, opakowaniami, obrazkami i nazwami, bez niczego z prawdziwej marki. **Nie przenoś tam nic z logo, kształtem butelki, nazwami ani opakowaniami marki.** Plik powstaje skryptem z głównego `index.html`, a skrypt i obrazki są poza repozytorium. Ma własne zapisy `mydelka-*` i własne pokoje. Przy pierwszym wejściu przepisuje postęp z „Chowanego na półce”. Testy: `GRA=gratki/mydelka/index.html node tests/boty.mjs` i tak samo pozostałe.
- „Chowanego na półce” nie ma na liście gier i ma `noindex`, żeby nie pokazywał się w wyszukiwarce. **Nie usuwaj samej gry**, autor gra w nią ze swojego linku. Nie dodawaj jej z powrotem do listy ani do promocji.
- `gratki/strona.js` to przyciski u góry strony: rankingi, nowości, gra tygodnia, odznaki, pomysły i udostępnianie.
  - **Nowości:** po każdej wielkiej aktualizacji dopisz wpis na początku `NOWE` i zmień datę `NG`. Plan jest taki, że co tydzień jedna gra dostaje wielką aktualizację.
  - **Gra tygodnia** zmienia się w poniedziałek. Wygrywa gra z największą liczbą głosów z poprzedniego tygodnia, a bez głosów następna z `KOL`. Nie zmieniaj kolejności w `ROD`, bo głosy to numery z tej listy.
  - **Odznaki** (`OD`) liczą się z zapisów gier w `Z()`. Zdobyte zostają na zawsze w `gratki-odznaki`. Gdy zmienisz kształt zapisu gry, popraw `Z()`. „Merdacze” liczą rundy, szczeniaki, kości i wywrotki w `ZAP.st`.
  - **Rankingi** (`REK`, okno `reko`) mają dla każdej gry listę 10 miejsc. Nowa gra potrzebuje wpisu w `REK` i pola w `Z()`. Ostatnia wartość 1 znaczy, że lepszy jest mniejszy wynik, np. czas. Rankingi pokazują nick z konta tylko wtedy, gdy ktoś sam to włączy. Zakresy i nicki od innych są sprawdzane (`REK`, `nickOk`). Przekaźnik jest publiczny, więc wynik da się podrobić.
  - **Pomysły** to jedyny własny tekst od graczy. Są zaszyfrowane i nie pokazują się na stronie. Czyta je `gratki/pomysly/` po otwarciu tajnego linku z kodem. Kodu nie ma i nie może być w repozytorium.
- `node gratki/naglowki.mjs` wpisuje do gier opis i obrazek do wyszukiwarki i podglądu linku oraz robi `sitemap.xml`. Uruchom po każdej podmianie pliku gry i po dodaniu nowej.
- Oceny to gwiazdki i gotowe słowa z listy, bez własnych tekstów, żeby nikt nie mógł nic brzydkiego napisać. Kolejność słów w `SLO` musi zostać taka sama. Serwer jest darmowy i może kiedyś zgubić oceny, dlatego każda przeglądarka wysyła swoją ocenę ponownie przy wejściu na stronę.
- `gratki/konto.js` to konta: nick i hasło, bez e-maila. Są nieobowiązkowe, bez nich wszystko działa jak dawniej. W grach ładuje go `licznik.js`, tylko gdy ktoś jest zalogowany.
  - Z nicku i hasła powstaje numer konta i klucz (PBKDF2), a zapisy idą zaszyfrowane (AES-GCM) jako wiadomości trwałe na dwa publiczne serwery MQTT: `broker.emqx.io` i `broker.hivemq.com`. Hasła nigdy nie wysyłamy, a nick tylko wtedy, gdy ktoś włączy go w rekordach. Hasła nie da się odzyskać.
  - Serwery są darmowe i mogą zgubić zapisy. Dlatego kopia jest zawsze na urządzeniu i zalogowana przeglądarka sama wysyła brakujące zapisy ponownie.
  - Nowa gra albo nowy klucz w `localStorage` wymaga wpisu w `GRY`. Nie zmieniaj liczby powtórzeń PBKDF2, soli ani nazw tematów, bo stare konta przestaną działać.
- `gratki/echoes-of-tomorrow/` („Echoes of Tomorrow”, miasto Aurelia) to gra dla jednej osoby, bez łączenia z internetem. Jest gotowa wersja 1.1: Stare Miasto i Dworzec, a po zakończeniu części pierwszej historia nocnego pociągu (biuro rzeczy znalezionych, nastawnia, wagon) i sześć tajnych znaków otwierających skrytkę. Model kotki jest w `kot-dane.js`. Plan autora: 1.2 Zielona Dzielnica, 2.0 przyszłość i zakończenia.
  - `gra.js` jest sklejony z kolejnych części (nagłówki `// ====`): silnik, ludzie, miasto, rynek, dworzec, wnętrza, historia, dźwięk, menu, gra. Historia to `KROKI`, `CELE` (26 zdjęć), `LISTY` i `WSPOM` (zagubione wspomnienia). Nie zmieniaj istniejących identyfikatorów, bo są w zapisach.
  - Trzy czasy to warstwy obrazu: 1 teraźniejszość, 2 przeszłość, 3 przyszłość, 4 ukryte ślady, 0 wspólne. Inny czas widać tylko w kadrze aparatu.
  - Zapis: `echoes-jutra` (jest też na koncie) i `echoes-foto` (obrazki zdjęć, tylko na urządzeniu, bo są duże).
  - `glosy.mp3` to jedno nagranie ze wszystkimi kwestiami (Piper), a `glosy.js` mówi, gdzie która się zaczyna. Po zmianie tekstu listu trzeba nagrać go ponownie.
- `gratki/survival/` („Survival”, kraina Greyland, rok 2038) to gra 3D dla jednej osoby, bez łączenia z internetem. Gotowe są dwie części: osiedle ze stacją paliw i blokiem A oraz osada OLD STATION. Plan autora: kolejne regiony, osady i ludzie, gra w kilka osób, setny dzień. Bez walki i bez potworów.
  - `gra.js` jest sklejony z kolejnych części (nagłówki `// ====`): silnik, materiały, meble, budowa, stacja, blok, mieszkania, okolica, dane, dźwięk, świat, okna, gra. W danych są rzeczy (`RZ`), przepisy (`PRZ`), kartki (`DOK`) i zadania (`ZADA`). Nie zmieniaj istniejących identyfikatorów, bo są w zapisach.
  - Tło przyrody (`tlo.mp3`) to prawdziwe nagrania z programu Blanket: ptaki, wiatr i strumień (CC0), świerszcze (domena publiczna).
  - Trawa to źdźbła z bliska i szerokie pasy dalej. Wysokość i kolor biorą z mapy liczonej raz z maski terenu (`mapaT`), więc nowy chodnik albo budynek wystarczy namalować przez `terP`.
  - OLD STATION to druga kraina na tej samej scenie (przesunięta o 512 m). Widać i liczy się tylko jedną naraz, przejazd drezyną je przełącza. Osada powstaje dopiero przy pierwszym przejeździe, wtedy też wczytuje się `ludzie-dane.js` (postacie MakeHuman, CC0). Mieszkańcy mają plan dnia i chodzą po siatce punktów. Zapis zrobiony w osadzie otwiera się w osadzie.
  - Doba trwa 60 minut gry. Zapis: `survival-1` (`o` to ustawienia, `g` to gra), jest też na koncie.
  - `ikony.js` to obrazki rzeczy zrobione z modeli 3D, a `glosy.mp3` i `glosy.js` to nagrania (Piper). Po zmianie modelu albo tekstu trzeba je zrobić ponownie.
- `gratki/ostatni-peron/` („The Last Platform”) łączy graczy przez `broker.emqx.io`, tematy od `ostatni-peron-9d27c4/v1/`. Osobny dworzec to pokój z czterocyfrowym kodem, a każdy odjazd pociągu ma własny pokój. Idą tylko liczby: pozycja, wygląd, numery ksywki z listy i stan stacji. Potwory liczy jedna przeglądarka. W testach ustaw `window.PERON_WS`.
  - `12-razem.js` to granie w 2–6 osób na jednym ekranie: klawiatura (WASD z myszą i strzałki), pady i dwie osoby dotykiem. Świat i potwory liczą się raz, a kamera, latarka, rzeczy i napisy są osobne. `zGr(J, …)` przełącza grę na gracza `J`, więc wszystko, co dotyczy jednej osoby, trzymaj w `ja`, a nie w zmiennej wspólnej. `tost` poza `zGr` pokazuje się wszystkim. Ten tryb nie łączy się z internetem.
  - Każda osoba ma trzy serca (`ja.ser`). Złapanie zabiera jedno i zamyka w skrytce z zamkiem (`ja.zam`). Kto nie ma serc (`odpadl`), ogląda innych, a pociąg na tę osobę nie czeka. Gdy drużyna skończy obecne zadanie (`etap()`), ta osoba dostaje minigrę `ja.pow` (zahamuj pociąg przy peronie) i wraca z jednym sercem. Przegrana jest dopiero, gdy odpadną wszyscy; „Spróbuj jeszcze raz” liczy numer nowej podróży z poprzedniego, więc drużyna zostaje razem.
  - Najkrótszy czas podróży jest w `ZAP.cz` (sekundy) i trafia do rankingu.
- Do testów służą `window.GRATKI_KONTO_WS` (lista serwerów kont), `window.GRATKI_WS` (inny serwer) i `window.GRATKI_T` (osobny temat).
