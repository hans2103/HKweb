import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection, reference } from 'astro:content';

// One Markdown file per project. Entries with `case: true` also get a case page
// at /werk/<id>, rendered from the Markdown body.
const werk = defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/werk' }),
    schema: z.object({
        title: z.string(),
        url: z.url(),
        client: z.string(),
        tech: z.array(z.string()).min(1),
        // One line under the card title.
        summary: z.string(),
        // A short paragraph for the featured project on the homepage.
        intro: z.string().optional(),
        relation: z.enum([
            'eigen klant',
            'eigen product',
            'met Perfect Web Team',
            'vrijwilligerswerk',
            'als sponsor'
        ]),
        // File name (without extension) in images/werk/; see scripts/generate-images.mjs.
        image: z.string(),
        order: z.number(),
        featured: z.boolean().default(false),
        case: z.boolean().default(false),
        role: z.string().optional(),
        // Before/after screenshots on the case page, from images/werk/screens/
        // (<image>-desktop.jpg and <image>-mobiel.jpg per side).
        compare: z
            .object({
                before: z.object({ label: z.string(), image: z.string() }),
                after: z.object({ label: z.string(), image: z.string() }),
                alt: z.object({
                    before: z.object({ desktop: z.string(), mobiel: z.string() }),
                    after: z.object({ desktop: z.string(), mobiel: z.string() })
                })
            })
            .optional(),
        since: z.number().optional()
    })
});

// One YAML file per open-source project, with every text in Dutch and English.
// Version, date and download come from GitHub; see src/lib/releases.ts. Text between
// backticks becomes <code>, `{zip}` in `install` the file name of the latest release.
const labelled = z.object({ label: z.string(), code: z.string() });

const projectText = z.strictObject({
    name: z.string(),
    // One line in the overview and on the homepage.
    summary: z.string(),
    // What goes in and what comes out.
    from: z.string(),
    to: z.string(),
    works: z.string(),
    headline: z.string(),
    lead: z.string().min(50),
    problem: z.string(),
    // Two pieces of code side by side; without it the page shows `from` and `to`.
    example: z.strictObject({ before: labelled, after: labelled }).optional(),
    // For a larger project: an input card and the steps to the result.
    story: z
        .strictObject({
            card: z.strictObject({
                label: z.string(),
                title: z.string(),
                rows: z.array(z.strictObject({ name: z.string(), value: z.string() }))
            }),
            title: z.string(),
            steps: z.array(z.strictObject({ title: z.string(), text: z.string() })).min(2)
        })
        .optional(),
    doesTitle: z.string().optional(),
    does: z.array(z.string()).min(1),
    // The separate extensions in a package.
    contains: z.array(z.string()).optional(),
    // Screenshot in this language, sample data only: images/projecten/<name>.png.
    image: z
        .strictObject({
            name: z.string(),
            width: z.number(),
            height: z.number(),
            alt: z.string(),
            caption: z.string()
        })
        .optional(),
    needs: z
        .array(z.strictObject({ name: z.string(), value: z.string(), note: z.string().optional() }))
        .min(1),
    install: z
        .array(z.union([z.string(), z.strictObject({ text: z.string(), code: z.string() })]))
        .min(1)
});

const projecten = defineCollection({
    loader: glob({ pattern: '*.yaml', base: './src/content/projecten' }),
    schema: z.strictObject({
        // Repository name at github.com/hans2103.
        repo: z.string(),
        category: z.enum(['joomla', 'magento', 'tools']),
        licence: z.enum(['GPL-2.0', 'GPL-2.0+', 'GPL-3.0', 'MIT']),
        // Language of the release notes on GitHub.
        notesLang: z.enum(['nl', 'en']),
        related: z.array(reference('projecten')),
        nl: projectText,
        en: projectText
    })
});

export const collections = { werk, projecten };
