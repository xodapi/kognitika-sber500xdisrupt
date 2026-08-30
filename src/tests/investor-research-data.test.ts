import { describe, expect, it } from 'vitest';

import {
  competitors,
  findCompetitor,
  findPublication,
  publications,
} from '../../apps/investor/src/research-data';

function expectUniqueWebSlugs(slugs: string[]) {
  expect(new Set(slugs).size).toBe(slugs.length);
  for (const slug of slugs) {
    expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  }
}

function expectHttpsSources(sources: Array<{ label: string; url: string }>) {
  expect(sources.length).toBeGreaterThan(0);
  for (const source of sources) {
    expect(source.label.trim()).not.toBe('');
    expect(new URL(source.url).protocol).toBe('https:');
  }
}

describe('investor research data contract', () => {
  it('uses stable unique slugs that resolve to their records', () => {
    expectUniqueWebSlugs(competitors.map(({ slug }) => slug));
    expectUniqueWebSlugs(publications.map(({ slug }) => slug));

    for (const competitor of competitors) {
      expect(findCompetitor(competitor.slug)).toBe(competitor);
    }
    for (const publication of publications) {
      expect(findPublication(publication.slug)).toBe(publication);
    }
  });

  it('keeps at least one valid HTTPS source on every record', () => {
    for (const competitor of competitors) expectHttpsSources(competitor.sources);
    for (const publication of publications) expectHttpsSources(publication.sources);
  });

  it('keeps uncertainty and claim boundaries visible', () => {
    for (const competitor of competitors) {
      expect(competitor.unknown.length).toBeGreaterThan(0);
      expect(competitor.implication.trim()).not.toBe('');
    }

    for (const publication of publications) {
      expect(publication.limitation.trim()).not.toBe('');
      expect(publication.prohibitedClaim).toMatch(/^Нельзя(?:\s|:)/);
    }
  });

  it('does not put unsupported percentage uplift claims into product implications', () => {
    for (const competitor of competitors) {
      expect(competitor.implication).not.toMatch(/\d\s*(?:–|-|—)?\s*\d*\s*%/);
    }
    for (const publication of publications) {
      expect(publication.productImplication).not.toMatch(/\d\s*(?:–|-|—)?\s*\d*\s*%/);
    }
  });
});
