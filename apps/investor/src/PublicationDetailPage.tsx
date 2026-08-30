import { ArrowLeft, Ban, FlaskConical, Lightbulb, Microscope } from 'lucide-react';
import ResearchLayout, { ResearchSources } from './ResearchLayout';
import type { PublicationRecord } from './research-data';

export default function PublicationDetailPage({ publication }: { publication: PublicationRecord }) {
  return <ResearchLayout title={`${publication.title} — разбор Kognitika`} description={`${publication.title}: дизайн, результат, ограничения и безопасный продуктовый вывод.`}>
    <section className="record-hero publication-record-hero"><div className="research-container"><a className="record-back" href="/publications"><ArrowLeft size={16} aria-hidden="true" /> Все публикации</a><div className="publication-record-meta"><span>{publication.status}</span><time>{publication.year}</time><strong>{publication.area}</strong></div><h1>{publication.title}</h1><p>{publication.citation}</p><ul>{publication.identifiers.map((identifier) => <li key={identifier}>{identifier}</li>)}</ul></div></section>
    <section className="research-section research-container evidence-record-grid"><article><Microscope aria-hidden="true" /><p className="panel-label">Дизайн</p><h2>Как получен результат</h2><p>{publication.design}</p></article><article><FlaskConical aria-hidden="true" /><p className="panel-label">Главный вывод</p><h2>Что сообщает работа</h2><p>{publication.finding}</p></article><article><Lightbulb aria-hidden="true" /><p className="panel-label">Для MVP</p><h2>Безопасное применение</h2><p>{publication.productImplication}</p></article></section>
    <section className="research-section research-section-raised"><div className="research-container limitation-grid"><article><p className="research-kicker">Ограничение</p><h2>{publication.limitation}</h2></article><article className="prohibited-claim"><Ban aria-hidden="true" /><strong>Чего нельзя утверждать</strong><p>{publication.prohibitedClaim}</p></article></div></section>
    <section className="research-section research-container record-sources"><header className="research-intro"><p>Provenance</p><h2>Запись и полный источник</h2><span>При расхождении карточки и первоисточника приоритет всегда имеет первоисточник.</span></header><ResearchSources sources={publication.sources} /></section>
  </ResearchLayout>;
}
