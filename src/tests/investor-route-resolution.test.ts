import { describe, expect, it } from 'vitest';

import { resolveResearchRoute } from '../../apps/investor/src/route-resolution';

describe('investor research route resolution', () => {
  it.each([
    ['/research', { kind: 'research' }],
    ['/competitors', { kind: 'competitors' }],
    ['/competitors/muse', { kind: 'competitor-detail', slug: 'muse' }],
    ['/competitors/unknown', { kind: 'competitors' }],
    ['/publications', { kind: 'publications' }],
    ['/publications/working-memory-transfer-2025', { kind: 'publication-detail', slug: 'working-memory-transfer-2025' }],
    ['/publications/unknown', { kind: 'publications' }],
    ['/competitors/%E0%A4%A', { kind: 'competitors' }],
    ['/methodology/', { kind: 'methodology' }],
    ['/science/', { kind: 'science' }],
    ['/summary/', { kind: 'summary' }],
  ])('resolves %s', (pathname, expected) => {
    expect(resolveResearchRoute(pathname)).toEqual(expected);
  });
});
