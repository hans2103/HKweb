// The open-source pages: every project in both languages, linked to each other, with
// nothing in the release notes that points to internal work.

import { readdirSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import saved from '../data/releases.json';
import { htmlPages, readDist } from './dist';

const ids = readdirSync(join(import.meta.dirname, '../content/projecten')).map((file) =>
    file.replace('.yaml', '')
);
const overviews = { nl: readDist('open-source.html'), en: readDist('en/open-source.html') };
const text = (html: string) =>
    html
        .replace(/<[^>]+>/g, ' ')
        .replace(/&#?\w+;/g, ' ')
        .replace(/\s+/g, ' ');

describe.each(['nl', 'en'] as const)('overview in %s', (lang) => {
    const html = overviews[lang];
    const base = lang === 'en' ? '/en/open-source' : '/open-source';

    it.each(ids)('lists %s', (id) => {
        expect(html).toContain(`href="${base}/${id}"`);
    });

    it('counts every project in the filter', () => {
        const counts = [...text(html).matchAll(/(?:Alles|All|Joomla|Magento|tools) \((\d+)\)/g)];
        const [all, ...rest] = counts.map(([, count]) => Number(count));
        expect(all).toBe(ids.length);
        expect(rest.reduce((sum, count) => sum + count)).toBe(all);
    });
});

describe.each(ids)('%s', (id) => {
    const nl = readDist(`open-source/${id}.html`);
    const en = readDist(`en/open-source/${id}.html`);

    it('links both languages to each other', () => {
        for (const html of [nl, en]) {
            expect(html).toContain(`hreflang="nl" href="https://hkweb.nl/open-source/${id}"`);
            expect(html).toContain(`hreflang="en" href="https://hkweb.nl/en/open-source/${id}"`);
        }
        expect(nl).toMatch(new RegExp(`class="site-lang" href="/en/open-source/${id}"`));
        expect(en).toMatch(new RegExp(`class="site-lang" href="/open-source/${id}"`));
    });

    it('offers a download or the installation, and the code', () => {
        expect(nl).toMatch(
            /class="button button--cta" href="(https:\/\/github\.com\/|#installeren")/
        );
        expect(nl).toContain('href="https://github.com/hans2103/');
        expect(nl).not.toContain('{zip}');
    });
});

describe('support', () => {
    it('is asked for once per open-source page, and only with a link that is set', () => {
        for (const [file, html] of htmlPages()) {
            const expected = process.env.SPONSOR_URL && file.includes('open-source') ? 1 : 0;
            expect(html.split('class="support"').length - 1, file).toBe(expected);
        }
    });
});

describe('unofficial projects', () => {
    it.each([
        ['magento-malware-scan', 'geen product van adobe', 'not a product of adobe'],
        ['informanagement', 'niet gemaakt of ondersteund', 'not made or supported'],
        ['google-tasks-mcp', 'geen product van google', 'not a product of google']
    ])('%s says so', (id, nl, en) => {
        expect(text(readDist(`open-source/${id}.html`)).toLowerCase()).toContain(nl);
        expect(text(readDist(`en/open-source/${id}.html`)).toLowerCase()).toContain(en);
    });
});

describe('release notes', () => {
    const versions = (html: string) => html.match(/<ol class="versions">[\s\S]*?<\/ol>/)?.[0] ?? '';
    const built = htmlPages()
        .filter(([file]) => /open-source\//.test(file))
        .map(([file, html]): [string, string] => [file, text(versions(html))]);

    it.each([
        ...built,
        [
            'releases.json',
            JSON.stringify(
                Object.values(saved)
                    .flat()
                    .map((r) => r.notes)
            )
        ]
    ])('has no issue numbers or repositories in %s', (_file, notes) => {
        expect(notes).not.toMatch(/#\d+/);
        expect(notes).not.toMatch(/github\.com/);
        expect(notes).not.toMatch(/\b(?:uit|from) [a-z\d]+_[a-z]/);
    });
});
