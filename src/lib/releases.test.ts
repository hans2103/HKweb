import { describe, expect, it, vi } from 'vitest';

import { loadReleases, type Releases } from './releases';

const api = (tag: string, published: string, extra = {}) => ({
    tag_name: tag,
    published_at: published,
    html_url: `https://github.com/hans2103/example/releases/tag/${tag}`,
    draft: false,
    prerelease: false,
    body: '### Nieuw\n- #1 iets',
    assets: [
        { name: 'checksums.txt', browser_download_url: 'https://example.com/checksums.txt' },
        { name: 'example.zip', browser_download_url: 'https://example.com/example.zip' }
    ],
    ...extra
});

const answer = (body: unknown, status = 200) =>
    vi.fn(async () => new Response(JSON.stringify(body), { status })) as typeof fetch;

const saved: Releases = {
    example: [
        {
            version: '1.0.0',
            date: '2026-01-01',
            url: 'https://example.com',
            notes: { added: [], fixed: [], rest: 'none' }
        }
    ]
};

describe('loadReleases', () => {
    it('keeps the three newest published releases', async () => {
        const fetch = answer([
            api('v1.0.0', '2026-01-01T10:00:00Z'),
            api('v1.3.0', '2026-04-01T10:00:00Z'),
            api('v1.4.0-beta', '2026-05-01T10:00:00Z', { prerelease: true }),
            api('1.2.0', '2026-03-01T10:00:00Z'),
            api('v1.1.0', '2026-02-01T10:00:00Z'),
            api('v2.0.0', '2026-06-01T10:00:00Z', { draft: true, published_at: null })
        ]);
        const { example } = await loadReleases(['example'], {}, { fetch });

        expect(example.map(({ version }) => version)).toEqual(['1.3.0', '1.2.0', '1.1.0']);
        expect(example[0]).toMatchObject({
            date: '2026-04-01',
            zip: { name: 'example.zip' },
            notes: { added: ['Iets'] }
        });
    });

    it('has no releases for a project without any', async () => {
        expect(await loadReleases(['example'], saved, { fetch: answer([]) })).toEqual({
            example: []
        });
    });

    it.each([
        ['GitHub refuses', answer({ message: 'rate limit' }, 403)],
        ['GitHub is unreachable', vi.fn().mockRejectedValue(new Error('offline'))],
        ['the answer is not JSON', vi.fn(async () => new Response('<html>')) as typeof fetch]
    ])('uses the saved releases when %s', async (_case, fetch) => {
        const warn = vi.fn();
        expect(await loadReleases(['example'], saved, { fetch, warn })).toEqual(saved);
        expect(warn).toHaveBeenCalledOnce();
    });

    it('has an empty list when nothing was saved either', async () => {
        const fetch = answer({}, 500);
        expect(await loadReleases(['new'], saved, { fetch, warn: vi.fn() })).toEqual({ new: [] });
    });
});
