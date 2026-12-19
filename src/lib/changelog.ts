// Turns GitHub release notes into a short list for visitors: only what is new and
// what is fixed. Anything that names another repository or internal tooling is left
// out, because release notes are written for developers and the site is public.

export type Notes = {
    added: string[];
    fixed: string[];
    /** What else the notes hold: nothing, only upkeep, or text we don't recognise. */
    rest: 'none' | 'maintenance' | 'other';
};

type Section = 'added' | 'fixed' | 'maintenance' | 'ignored' | 'other';

const SECTIONS: [RegExp, Section][] = [
    [/^(added|new|features|nieuw|verbeteringen|improvements)\b/i, 'added'],
    [/^(fixed|fixes|bug ?fixes|opgelost)\b/i, 'fixed'],
    [/^(documentatie|documentation|docs|onderhoud|maintenance|chores?)\b/i, 'maintenance'],
    // The page has its own instructions.
    [/^(installation|installeren|upgrad|bijwerken)/i, 'ignored']
];

const OTHER_REPO = [
    // owner/repo#12
    /[\w.-]+\/[\w.-]+#\d+/,
    /github\.com\/[\w.-]+\/[\w.-]+/i,
    // "uit some_repo", "ported from owner/repo"
    /\b(?:uit|from|of)\s+`?[\w.-]*[a-z\d][_/][\w./-]+/i,
    // An issue number left after the own ones are stripped belongs to something else.
    /#\d+/
];

const TOOLING =
    /\bCI\b|\bci-local\b|\bpre-push\b|\brelease (?:workflow|notes)\b|\w::\w|\bworkflow_|\bdocblock\b|\btooling\b|\b(?:bin|build)\/|\bCLAUDE\b|\bAIdocs\b|\bREADME\b|\bPR['’]?s\b|\blicen[cs]e text\b/;

const MAX_LENGTH = 200;
const MAX_ITEMS = 6;

const plain = (markdown: string) =>
    markdown
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/\*\*|__|`/g, '')
        .replace(/(^|\s)\*([^*\s][^*]*)\*/g, '$1$2')
        .replace(/\s+/g, ' ')
        .trim();

const shorten = (text: string) => {
    if (text.length <= MAX_LENGTH) return text;
    const end = text.slice(0, MAX_LENGTH).search(/[.!?](?=\s+\p{Lu})(?!.*[.!?]\s+\p{Lu})/u);
    if (end > 0) return text.slice(0, end + 1);
    return `${text.slice(0, text.lastIndexOf(' ', MAX_LENGTH))}…`;
};

/** One list item as a visitor may read it, or undefined when it must stay out. */
function clean(item: string): string | undefined {
    const own = item
        .replace(/^#\d+\s+/, '')
        .replace(/\s*\((?:#\d+(?:,\s*)?)+\)/g, '')
        // "(port uit X)" says where code came from, not what changed.
        .replace(/\s*\(port (?:uit|of|from) [^)#/_]*\)/gi, '');

    if (OTHER_REPO.some((pattern) => pattern.test(own)) || TOOLING.test(own)) return undefined;

    const text = shorten(plain(own)).replace(/:$/, '');
    if (!/^["'“‘(<{\p{L}\d]/u.test(text)) return undefined;
    // Leave identifiers such as `php_minimum` as they are.
    return /^\w+[_(]/.test(text) ? text : text[0].toUpperCase() + text.slice(1);
}

export function parseNotes(body: string | null | undefined): Notes {
    const items: Record<Section, string[]> = {
        added: [],
        fixed: [],
        maintenance: [],
        ignored: [],
        other: []
    };
    let section: Section = 'other';
    let open = false;

    for (const line of (body ?? '').replace(/```[\s\S]*?(```|$)/g, '').split(/\r?\n/)) {
        const heading = line.match(/^#{1,6}\s+(.+)/)?.[1];
        const bullet = line.match(/^[-*]\s+(.+)/)?.[1];

        if (heading) {
            section = SECTIONS.find(([pattern]) => pattern.test(heading))?.[1] ?? 'other';
            open = false;
        } else if (bullet) {
            items[section].push(bullet);
            open = true;
        } else if (/^\s+[-*]\s/.test(line)) {
            // Nested items are details; the item above says enough.
            open = false;
        } else if (open && /^\s+\S/.test(line)) {
            items[section][items[section].length - 1] += ` ${line.trim()}`;
        } else if (line.trim()) {
            open = false;
            if (section === 'other') items.other.push(line);
        }
    }

    const keep = (list: string[]) =>
        list
            .map(clean)
            .filter((item) => item !== undefined)
            .slice(0, MAX_ITEMS);
    const dropped = items.added.length + items.fixed.length + items.maintenance.length > 0;

    return {
        added: keep(items.added),
        fixed: keep(items.fixed),
        rest: dropped ? 'maintenance' : items.other.length > 0 ? 'other' : 'none'
    };
}
