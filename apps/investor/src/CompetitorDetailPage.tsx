import { ArrowLeft, CheckCircle2, CircleHelp, Lightbulb, RadioTower } from 'lucide-react';
import ResearchLayout, { ResearchSources } from './ResearchLayout';
import type { CompetitorRecord } from './research-data';

export default function CompetitorDetailPage({ competitor }: { competitor: CompetitorRecord }) {
  return <ResearchLayout title={`${competitor.name}: конкурентный разбор Kognitika`} description={`${competitor.name}: точка входа, обратная связь, адаптация, ограничения и вывод для Kognitika.`}>
    <section className="record-hero"><div className="research-container"><a className="record-back" href="/competitors"><ArrowLeft size={16} aria-hidden="true" /> Все конкуренты</a><p className="research-kicker">{competitor.category}</p><h1>{competitor.name}</h1><p>{competitor.summary}</p></div></section>
    <section className="record-facts"><div className="research-container"><dl><div><dt>Точка входа</dt><dd>{competitor.entryPoint}</dd></div><div><dt>Петля обратной связи</dt><dd>{competitor.feedbackLoop}</dd></div><div><dt>Роль адаптации</dt><dd>{competitor.adaptation}</dd></div><div><dt>Оборудование</dt><dd>{competitor.hardware}</dd></div></dl></div></section>
    <section className="research-section research-container record-grid"><article className="record-panel"><CheckCircle2 aria-hidden="true" /><p className="panel-label">Что подтверждается</p><h2>Факты из открытых источников</h2><ul>{competitor.confirmed.map((item) => <li key={item}>{item}</li>)}</ul></article><article className="record-panel record-panel-caution"><CircleHelp aria-hidden="true" /><p className="panel-label">Что неизвестно</p><h2>Граница публичных данных</h2><ul>{competitor.unknown.map((item) => <li key={item}>{item}</li>)}</ul></article></section>
    <section className="research-section research-section-raised"><div className="research-container record-conclusion"><div><Lightbulb aria-hidden="true" /><p className="research-kicker">Вывод для MVP</p><h2>{competitor.implication}</h2></div><aside><RadioTower aria-hidden="true" /><strong>Принцип сравнения</strong><p>Мы не оцениваем компанию целиком и не строим рейтинг. Карточка фиксирует только доступные продуктовые факты и границы вывода.</p></aside></div></section>
    <section className="research-section research-container record-sources"><header className="research-intro"><p>Provenance</p><h2>Первичные ссылки</h2><span>Коммерческая страница подтверждает описание продукта, но не независимую эффективность.</span></header><ResearchSources sources={competitor.sources} /></section>
  </ResearchLayout>;
}
