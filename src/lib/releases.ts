// Releases of the open-source projects, read from the GitHub API during the build.
// GitHub allows 60 anonymous requests per hour per address, so a build can be
// refused: each repository then falls back to src/data/releases.json.
// Also imported by scripts/update-releases.mjs, so keep it free of Astro imports.

import { type Notes, parseNotes } from './changelog.ts';

export const GITHUB = 'https://github.com/hans2103';

export type Release = {
    version: string;
    /** ISO date, without time. */
    date: string;
    /** The release page on GitHub. */
    url: string;
    /** The installable zip, when the release has one. */
    zip?: { name: string; url: string };
    notes: Notes;
};

export type Releases = Record<string, Release[]>;

type ApiRelease = {
    tag_name: string;
    published_at: string | null;
    html_url: string;
    draft: boolean;
    prerelease: boolean;
    body: string | null;
    assets: { name: string; browser_download_url: string }[];
};

export type Options = {
    token?: string;
    fetch?: typeof globalThis.fetch;
    warn?: (message: string) => void;
};

/** How many versions a project page shows. */
const SHOWN = 3;

function toRelease(release: ApiRelease): Release {
    const zip = release.assets.find(({ name }) => name.endsWith('.zip'));
    return {
        version: release.tag_name.replace(/^v(?=\d)/, ''),
        date: release.published_at!.slice(0, 10),
        url: release.html_url,
        ...(zip && { zip: { name: zip.name, url: zip.browser_download_url } }),
        notes: parseNotes(release.body)
    };
}

export async function fetchReleases(
    repo: string,
    { token, fetch = globalThis.fetch }: Options = {}
): Promise<Release[]> {
    const response = await fetch(
        `https://api.github.com/repos/hans2103/${repo}/releases?per_page=10`,
        {
            headers: {
                Accept: 'application/vnd.github+json',
                'User-Agent': 'hkweb.nl',
                ...(token && { Authorization: `Bearer ${token}` })
            },
            signal: AbortSignal.timeout(10_000)
        }
    );
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);

    return ((await response.json()) as ApiRelease[])
        .filter(({ draft, prerelease, published_at }) => !draft && !prerelease && published_at)
        .sort((a, b) => b.published_at!.localeCompare(a.published_at!))
        .slice(0, SHOWN)
        .map(toRelease);
}

/** Never fails: a repository GitHub does not answer for keeps its saved releases. */
export async function loadReleases(
    repos: string[],
    saved: Releases,
    options: Options = {}
): Promise<Releases> {
    const { warn = console.warn } = options;
    const entries = await Promise.all(
        repos.map(async (repo): Promise<[string, Release[]]> => {
            try {
                return [repo, await fetchReleases(repo, options)];
            } catch (error) {
                warn(`[releases] ${repo}: ${(error as Error).message}; using the saved releases`);
                return [repo, saved[repo] ?? []];
            }
        })
    );
    return Object.fromEntries(entries);
}
