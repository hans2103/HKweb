import { describe, expect, it } from 'vitest';

import { parseNotes } from './changelog';

describe('parseNotes', () => {
    it('keeps new features and fixes, without issue numbers', () => {
        expect(
            parseNotes(
                "### Bugfixes\n- #000 schonere Markdown voor winkelpagina's (port uit Andere Plugin)\n\n### Nieuw\n- #21 canonical URL en taal in de frontmatter\n\n### Onderhoud\n- #000 iets intern"
            )
        ).toEqual({
            added: ['Canonical URL en taal in de frontmatter'],
            fixed: ["Schonere Markdown voor winkelpagina's"],
            rest: 'maintenance'
        });
    });

    it.each(['## Added', '### Nieuw', '### Verbeteringen', '## New'])('reads %s as new', (head) => {
        expect(parseNotes(`${head}\n\n- A thing`).added).toEqual(['A thing']);
    });

    it.each(['## Fixed', '### Bugfixes', '## Opgelost'])('reads %s as fixed', (head) => {
        expect(parseNotes(`${head}\n* A thing (#5)`).fixed).toEqual(['A thing']);
    });

    it.each([
        '- #000 hook heet anders (uit acme_webshop #645)',
        '- #000 script en guard uit acme_webshop',
        '- Fixed as in [acme/webshop#12](https://github.com/acme/webshop/issues/12)',
        '- Same problem as acme/webshop#12',
        '- Copied from https://github.com/acme/webshop',
        '- Ported from `acme_webshop`',
        '- Port of #645 in acme-webshop'
    ])('drops a line that points to another repository: %s', (line) => {
        expect(parseNotes(`### Nieuw\n${line}`)).toEqual({
            added: [],
            fixed: [],
            rest: 'maintenance'
        });
    });

    it.each([
        '- The release workflow stops at the prepare step',
        '- CI checks for the XML',
        '- #000 bin/ci-local.sh en pre-push hook',
        '- nginx-voorwaarde documenteren, docblock rechtgezet',
        '- `Helper::buildUrl()` accepts a parameter',
        '- The full GPL-3.0 licence text'
    ])('drops internal tooling: %s', (line) => {
        expect(parseNotes(`## Added\n${line}`).added).toEqual([]);
    });

    it('keeps option names and quoted parameters', () => {
        expect(
            parseNotes('## Nieuw\n- **Zoeken op datum:** met `from_date` en `to_date`.').added
        ).toEqual(['Zoeken op datum: met from_date en to_date.']);
    });

    it('turns links into text and joins wrapped lines, without nested items', () => {
        expect(
            parseNotes('## Added\n- See [the docs](https://example.com)\n  for more:\n  - detail')
                .added
        ).toEqual(['See the docs for more']);
    });

    it('cuts a long item after a whole sentence', () => {
        const [item] = parseNotes(`## Fixed\n- Short first sentence. ${'Long '.repeat(60)}`).fixed;
        expect(item).toBe('Short first sentence.');
    });

    it('drops items whose text went missing', () => {
        expect(parseNotes('### Fixed\n- : replaced  JOIN with').fixed).toEqual([]);
    });

    it('ignores code blocks', () => {
        expect(parseNotes('## Added\n```\n- not an item\n```\n- an item').added).toEqual([
            'An item'
        ]);
    });

    it('says when there is other text it does not recognise', () => {
        expect(parseNotes('- No heading above this').rest).toBe('other');
        expect(parseNotes('One paragraph.').rest).toBe('other');
        expect(parseNotes('## Gewijzigd\n- Iets').rest).toBe('other');
    });

    it('sees documentation and maintenance, or nothing at all', () => {
        expect(parseNotes('### Documentatie\n- #000 schermafbeeldingen').rest).toBe('maintenance');
        expect(parseNotes('## Changes\n\n## Installation\n\n1. Download it').rest).toBe('none');
        expect(parseNotes('').rest).toBe('none');
        expect(parseNotes(null).rest).toBe('none');
    });
});
