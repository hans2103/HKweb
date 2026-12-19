# Ontwerp: open source op hkweb.nl

Datum: 19 december 2026. Status: goedgekeurd op 19 december 2026.

## Waarom

De eigen Joomla-extensies, Magento-modules en tools staan verspreid op GitHub. hkweb.nl toont er
acht, zonder uitleg, versie of installatie. Een bezoeker moet kunnen vinden wat past, het
downloaden en Hans mailen als er hulp nodig is.

## Wat er komt

- `/open-source` en `/en/open-source`: overzicht van zeventien openbare projecten, nieuwste release
  eerst, met filter op Joomla, Magento en AI en tools. Elk project toont wat erin gaat en wat eruit komt.
- `/open-source/<id>` en `/en/open-source/<id>`, in deze volgorde: naam met de opbrengst als kop,
  download en kerngegevens; "Herkenbaar?" (het probleem, één alinea); voorbeeld; wat het doet; "Wat je
  site nodig heeft" (tabel, met optionele onderdelen en externe accounts); installeren; laatste drie
  versies; verwante projecten; hulp nodig.
- Grotere projecten krijgen extra onderdelen: stappen van invoer naar resultaat, schermafbeelding met
  bijschrift en "In één pakket". Dit zijn optionele velden; een kleine plugin houdt een korte pagina.
- Schermafbeeldingen tonen alleen voorbeeldgegevens, nooit een site van een klant.
- Elke pagina linkt naar dezelfde pagina in de andere taal (`hreflang`, taalwissel in de header).
  De rest van de site blijft Nederlands.
- Hoofdmenu: "Open source" vervangt "Vragen". Het blok met vragen blijft op de homepage.
  Op een telefoon staat de taalwissel naast het logo, zodat het menu op één regel past.
- Eén bescheiden regel om het werk te steunen, onder "Wat is er nieuw" en onder het overzicht. Alleen
  zichtbaar als `SPONSOR_URL` is ingesteld.
- Het extensieblok op de homepage linkt naar het overzicht.

## Niet

- Geen client-side JavaScript en geen nieuwe dependencies.
- Geen projecten uit privérepo's, geen klantnamen, geen betaalde producten of winkel.

## Aanpak

Overwogen: uitbreiden van hkweb.nl (gekozen: hergebruikt vormgeving, tests en hosting) of een los
subdomein (meer vrijheid, maar dubbel onderhoud en een DNS-wijziging).

- Een project is één bestand: `src/content/projecten/<id>.yaml`, met de teksten in `nl` en `en`.
  Het schema dwingt beide talen af. Dit vervangt `EXTENSIONS` in `src/data/site.ts`; homepage,
  JSON-LD, sitemap en llms.txt lezen dezelfde collectie.
- Het filter werkt met radioknoppen en `:has()`.
- `src/lib/releases.ts` haalt bij de build de releases op via de GitHub-API, met `GITHUB_TOKEN` als
  die er is. Antwoordt GitHub niet, dan gebruikt de build `src/data/releases.json` (bijgewerkt met
  `npm run releases`). De build faalt er nooit op.
- Een project zonder release toont "Nog geen release" en linkt naar de repo.
- Magento Malware Scan heet op de site onofficieel en alleen-lezen: geen product van Adobe, Hypernode of
  Sansec, en een schoon rapport is geen garantie.
- Changelog: alleen nieuwe functies en oplossingen. Issuenummers verdwijnen; regels die naar een
  andere repo verwijzen of over interne tooling gaan vallen weg. Wat het filter niet herkent, wordt
  niet getoond. Blijft er van een versie niets over, dan staat er "Alleen documentatie en onderhoud".
  Heeft een versie tekst zonder herkenbare kop, dan verwijst de pagina naar de toelichting op GitHub. De taal blijft die van GitHub, met het juiste `lang`-attribuut.
- Een GitHub Action start elke nacht een build via een Vercel deploy hook (secret
  `VERCEL_DEPLOY_HOOK`). Zonder secret doet de Action niets.

## Klaar wanneer

- Bestaande tests slagen, ook voor de nieuwe pagina's. Nieuw: changelogfilter, terugval zonder
  GitHub, beide talen per project, sitemap en llms.txt.
- Lighthouse 100 voor het overzicht en een projectpagina.
- Bekeken op 390 en 1280 pixels, licht en donker, en met het toetsenbord bediend.
