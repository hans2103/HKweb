# Open source op hkweb.nl: bouwplan

**Doel:** `/open-source` en `/en/open-source` met een pagina per project.
**Ontwerp:** `docs/superpowers/specs/2026-12-19-open-source-design.md`.
**Aanpak:** een contentcollectie (YAML, nl en en) plus releases van GitHub bij de build; gedeelde
componenten voor beide talen; bestaande tests bewaken de nieuwe pagina's.

## Randvoorwaarden

- Geen client-side JavaScript, geen `style`-attributen, geen nieuwe dependencies.
- Geen namen van klanten of privérepo's, ook niet in tests of commits.
- Lighthouse 100 in vier categorieën; WCAG AA in licht en donker.

## Taken

- [x] 1. `src/lib/changelog.ts`: `parseNotes(body): Notes` met `added`, `fixed` en
      `rest: 'none' | 'maintenance' | 'other'`. Test: `src/lib/changelog.test.ts`.
- [x] 2. `src/lib/releases.ts`: `loadReleases(repos, fallback, options)`; per repo terugvallen op
      `src/data/releases.json`. `npm run releases` schrijft dat bestand. Test: `releases.test.ts`.
- [x] 3. Collectie `projecten`: schema in `src/content.config.ts`, zeventien YAML-bestanden.
- [x] 4. `src/lib/projecten.ts` (`getProjects()`), `src/data/open-source.ts` (vaste teksten per taal),
      `ProjectList.astro`, `ProjectDetail.astro`, vier pagina's, taalwissel in de header.
- [x] 5. Homepage, JSON-LD, sitemap en llms.txt uit dezelfde collectie; `EXTENSIONS` weg.
- [x] 6. `.github/workflows/nightly.yml`: deploy hook, alleen met secret `VERCEL_DEPLOY_HOOK`.
- [x] 7. Tests op `dist/`: `open-source.test.ts`; Lighthouse-adressen; `CLAUDE.md` bijgewerkt.

## Waar het mis kan gaan

- GitHub geeft 403 (limiet) of antwoordt niet: de laatst bewaarde releases.
- Release-notes zonder koppen: niet stil weglaten, maar naar GitHub verwijzen.
- Een regel die een andere repo noemt, ook met markdown of haakjes: valt weg.
- Codevoorbeelden met `<` in release-notes: als tekst tonen, niet als HTML.
- Een project zonder release: geen kapotte downloadknop.
