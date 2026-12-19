import { getCollection } from 'astro:content';

import { OPEN_SOURCE } from '../data/open-source';
import { PAGES } from '../data/site';
import { getProjects, type Lang, projectPath } from './projecten';

export type IndexablePage = { path: string; title: string; summary: string };

/** The open-source overview and the page of every project, in one language. */
export async function openSourcePages(lang: Lang): Promise<IndexablePage[]> {
    const t = OPEN_SOURCE[lang];
    return [
        { path: projectPath(lang), title: t.list, summary: t.lead },
        ...(await getProjects()).map(({ id, data }) => ({
            path: projectPath(lang, id),
            title: data[lang].name,
            summary: data[lang].summary
        }))
    ];
}

/** The fixed pages plus one case page per `case: true` project. */
export async function sitePages(): Promise<IndexablePage[]> {
    const werk = (await getCollection('werk'))
        .filter((entry) => entry.data.case)
        .sort((a, b) => a.data.order - b.data.order);

    return [
        ...PAGES,
        ...werk.map(({ id, data }) => ({
            path: `/werk/${id}`,
            title: `Case: ${data.title}`,
            summary: data.intro ?? data.summary
        }))
    ];
}

/** Every indexable page. */
export const indexablePages = async (): Promise<IndexablePage[]> => [
    ...(await sitePages()),
    ...(await openSourcePages('nl')),
    ...(await openSourcePages('en'))
];
