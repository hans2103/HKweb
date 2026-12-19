// The open-source projects with their releases, as the pages show them.

import { type CollectionEntry, getCollection } from 'astro:content';

import saved from '../data/releases.json';
import { GITHUB, loadReleases, type Release, type Releases } from './releases';

export type Lang = 'nl' | 'en';

export type Project = CollectionEntry<'projecten'> & {
    url: string;
    releases: Release[];
    /** The newest release; undefined while a project has none. */
    latest?: Release;
};

async function load(): Promise<Project[]> {
    const entries = await getCollection('projecten');
    const releases = await loadReleases(
        entries.map(({ data }) => data.repo),
        saved as Releases,
        { token: process.env.GITHUB_TOKEN }
    );

    return entries
        .map((entry) => ({
            ...entry,
            url: `${GITHUB}/${entry.data.repo}`,
            releases: releases[entry.data.repo],
            latest: releases[entry.data.repo][0]
        }))
        .sort(
            (a, b) =>
                (b.latest?.date ?? '').localeCompare(a.latest?.date ?? '') ||
                a.id.localeCompare(b.id)
        );
}

let projects: Promise<Project[]> | undefined;

/** Every project, newest release first. GitHub is asked once per build. */
export const getProjects = () => (projects ??= load());

export const projectPath = (lang: Lang, id?: string) =>
    `${lang === 'en' ? '/en' : ''}/open-source${id ? `/${id}` : ''}`;

export const formatDate = (lang: Lang, date: string, month: 'short' | 'long' = 'short') =>
    new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'nl-NL', {
        day: 'numeric',
        month,
        year: 'numeric',
        timeZone: 'UTC'
    }).format(new Date(date));
