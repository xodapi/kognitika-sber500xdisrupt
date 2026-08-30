import { findCompetitor, findPublication } from './research-data';

export type ResearchRoute =
  | { kind: 'competitor-detail'; slug: string }
  | { kind: 'competitors' }
  | { kind: 'methodology' }
  | { kind: 'publication-detail'; slug: string }
  | { kind: 'publications' }
  | { kind: 'research' }
  | { kind: 'app' }
  | { kind: 'science' }
  | { kind: 'summary' }
  | { kind: 'application' }
  | { kind: 'hypothesis' }
  | { kind: 'architecture' }
  | { kind: 'metrics' }
  | { kind: 'gtm' };

function decodeSlug(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return '';
  }
}

export function resolveResearchRoute(pathname: string): ResearchRoute {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const competitorMatch = normalizedPath.match(/^\/competitors\/([^/]+)$/);
  const publicationMatch = normalizedPath.match(/^\/publications\/([^/]+)$/);

  if (normalizedPath === '/science') return { kind: 'science' };
  if (normalizedPath === '/summary') return { kind: 'summary' };
  if (normalizedPath === '/research') return { kind: 'research' };
  if (normalizedPath === '/competitors') return { kind: 'competitors' };
  if (competitorMatch) {
    const slug = decodeSlug(competitorMatch[1]);
    return findCompetitor(slug) ? { kind: 'competitor-detail', slug } : { kind: 'competitors' };
  }
  if (normalizedPath === '/publications') return { kind: 'publications' };
  if (publicationMatch) {
    const slug = decodeSlug(publicationMatch[1]);
    return findPublication(slug) ? { kind: 'publication-detail', slug } : { kind: 'publications' };
  }
  if (normalizedPath === '/methodology') return { kind: 'methodology' };
  if (normalizedPath === '/application') return { kind: 'application' };
  if (normalizedPath === '/hypothesis') return { kind: 'hypothesis' };
  if (normalizedPath === '/architecture') return { kind: 'architecture' };
  if (normalizedPath === '/metrics') return { kind: 'metrics' };
  if (normalizedPath === '/gtm') return { kind: 'gtm' };
  return { kind: 'app' };
}
