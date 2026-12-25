# Publikowanie

GitHub Pages wyświetla gałąź `main`. Każdy push na `main` po chwili zmienia grę u wszystkich. Zmiana na innej gałęzi nie jest widoczna pod linkiem, dopóki nie trafi do `main`.

## Przed wysłaniem

1. Uruchom testy opisane w [testy.md](testy.md).
2. Sprawdź, czy zmiana stanu lub zasad wymaga nowego numeru `vN` ([architektura.md](architektura.md)).
3. Sprawdź, czy w zmianach i opisie commita nie ma prywatnych danych. Repozytorium jest publiczne, razem z historią.

## Podpis commitów

Commity mają neutralnego autora, żeby nie ujawniać danych właściciela:

```sh
git -c user.name='Chowany na polce' -c user.email='gra@example.invalid' commit
```

Nie dodawaj do opisu linków do prywatnych rozmów. Łączenie pull requesta przyciskiem na GitHubie może podpisać commit danymi konta. Właściciel może temu zapobiec, włączając w ustawieniach GitHuba „Keep my email addresses private” i sprawdzając, jaką nazwę ma w profilu.

## Po wysłaniu

```sh
curl -s "https://peper0.github.io/chowany-na-polce/?t=$(date +%s)" | cmp - index.html && echo opublikowane
node tests/zywo.mjs https://peper0.github.io/chowany-na-polce/ 120
```

Publikacja trwa zwykle do kilku minut. Gracze z otwartą grą muszą odświeżyć stronę.

## Cofnięcie zmiany

`git revert <commit>` i push na `main`. Jeśli cofany commit zmienił numer `vN`, użyj nowego, wyższego numeru zamiast wracać do starego.
