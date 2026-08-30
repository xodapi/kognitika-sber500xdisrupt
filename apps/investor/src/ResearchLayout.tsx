import { ArrowLeft, ExternalLink } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';
import type { ResearchSource } from './research-data';
import './research.css';

const navItems = [
  { href: '/research', label: 'Обзор' },
  { href: '/competitors', label: 'Конкуренты' },
  { href: '/publications', label: 'Публикации' },
  { href: '/methodology', label: 'Методология' },
];

interface ResearchLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

function isCurrentPath(href: string) {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  if (href === '/research') return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function ResearchSources({ sources }: { sources: ResearchSource[] }) {
  return <ul className="research-source-list">{sources.map((source) => <li key={`${source.kind}-${source.url}`}><a href={source.url} target="_blank" rel="noopener noreferrer" aria-label={`${source.label}, откроется в новой вкладке`}><span>{source.kind}</span>{source.label}<ExternalLink size={14} aria-hidden="true" /></a></li>)}</ul>;
}

export default function ResearchLayout({ title, description, children }: ResearchLayoutProps) {
  useEffect(() => {
    const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
    const canonicalUrl = `https://p.kognitika.ru${pathname}`;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [description, title]);

  return <div className="research-page" id="top">
    <a className="research-skip" href="#research-main">К основному содержанию</a>
    <header className="research-nav">
      <div className="research-container research-nav-inner">
        <a className="research-brand" href="/"><span>K</span><strong>KOGNITIKA</strong><small>Research</small></a>
        <nav aria-label="Исследовательский раздел">{navItems.map((item) => <a key={item.href} href={item.href} aria-current={isCurrentPath(item.href) ? 'page' : undefined}>{item.label}</a>)}</nav>
        <a className="research-return" href="/"><ArrowLeft size={16} aria-hidden="true" /> Презентация</a>
      </div>
    </header>
    <main id="research-main">{children}</main>
    <footer className="research-footer">
      <div className="research-container research-footer-inner">
        <a className="research-brand" href="/"><span>K</span><strong>KOGNITIKA</strong><small>Research</small></a>
        <p>Публичный журнал источников, ограничений и продуктовых выводов.</p>
        <a href="#top">Наверх</a>
      </div>
    </footer>
  </div>;
}
