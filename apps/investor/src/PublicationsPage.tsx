import { ArrowRight, BookOpenCheck, FlaskConical, Scale } from 'lucide-react';
import ResearchLayout from './ResearchLayout';
import { publications, type EvidenceStatus, RESEARCH_CHECKED_AT } from './research-data';

const statusOrder: EvidenceStatus[] = ['Опорная работа', 'Новая граница', 'Исследовательский прототип', 'Узкий результат'];
const statusDescription: Record<EvidenceStatus, string> = {
  'Опорная работа': 'Обзоры и метаанализы, задающие безопасные границы продуктовых утверждений.',
  'Новая граница': 'Свежие направления, важные для R&D, но ещё не готовые стать обещанием продукта.',
  'Исследовательский прототип': 'Узкие экспериментальные реализации замкнутого или сенсорного контура.',
  'Узкий результат': 'Важный вывод, который особенно легко неверно обобщить на другой протокол или аудиторию.',
};

export default function PublicationsPage() {
  return <ResearchLayout title="Научные публикации Kognitika" description="Публичная библиотека научных публикаций Kognitika с дизайном исследований, ограничениями и безопасными продуктовыми выводами.">
    <section className="research-subhero"><div className="research-container"><p className="research-kicker">Evidence library · проверено {RESEARCH_CHECKED_AT}</p><h1>Научные публикации:<br /><em>результат вместе с ограничением</em></h1><p>В библиотеку попадают работы, которые меняют продуктовую гипотезу, помогают спроектировать эксперимент или запрещают слишком сильный маркетинговый вывод.</p></div></section>
    <section className="research-summary-band"><div className="research-container"><article><BookOpenCheck aria-hidden="true" /><strong>Сначала дизайн</strong><p>Метаанализ, наблюдение и proof-of-concept отвечают на разные вопросы.</p></article><article><Scale aria-hidden="true" /><strong>Затем ограничение</strong><p>Популяция, контроль и outcome важнее впечатляющего заголовка.</p></article><article><FlaskConical aria-hidden="true" /><strong>Потом эксперимент</strong><p>Источник формирует проверку MVP, но не подменяет собственные данные.</p></article></div></section>
    {statusOrder.map((status) => {
      const records = publications.filter((publication) => publication.status === status).sort((a, b) => b.year - a.year);
      return <section className="research-section research-container publication-group" key={status}><header className="research-intro"><p>{String(statusOrder.indexOf(status) + 1).padStart(2, '0')} · статус</p><h2>{status}</h2><span>{statusDescription[status]}</span></header><div className="publication-list">{records.map((publication) => <a href={`/publications/${publication.slug}`} key={publication.slug}><div className="publication-meta"><time>{publication.year}</time><span>{publication.area}</span></div><div><h3>{publication.title}</h3><p>{publication.finding}</p><ul>{publication.identifiers.map((identifier) => <li key={identifier}>{identifier}</li>)}</ul></div><strong>Разобрать работу <ArrowRight size={15} aria-hidden="true" /></strong></a>)}</div></section>;
    })}
    <section className="research-callout"><div className="research-container"><p className="research-kicker">Главная научная граница</p><h2>Улучшение конкретной задачи не равно общему улучшению когнитивных способностей.</h2><p>Поэтому Kognitika измеряет выполнение микрораунда и продуктовый возврат. Дальний перенос, медицинские исходы и польза wearable требуют отдельных протоколов.</p><a href="/publications/working-memory-transfer-2025">Свежий метаанализ 2025 года <ArrowRight size={16} aria-hidden="true" /></a></div></section>
  </ResearchLayout>;
}
