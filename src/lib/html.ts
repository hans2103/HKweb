/** Strips the single wrapping <div> of the legal texts in src/content/legal/. */
export const unwrap = (html: string) =>
    html
        .trim()
        .replace(/^<div>/, '')
        .replace(/<\/div>$/, '');

const escapeHtml = (text: string) =>
    text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Plain text in which `backticks` mark code, as HTML. */
export const inlineCode = (text: string) =>
    escapeHtml(text.trim()).replace(/`([^`]+)`/g, '<code>$1</code>');
