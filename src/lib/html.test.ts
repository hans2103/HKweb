import { describe, expect, it } from 'vitest';

import { inlineCode } from './html';

describe('inlineCode', () => {
    it('marks code and escapes HTML', () => {
        expect(inlineCode('Zet `<b>` in a & b')).toBe('Zet <code>&lt;b&gt;</code> in a &amp; b');
    });
});
