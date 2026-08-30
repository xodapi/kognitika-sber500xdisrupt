import { ArrowRight, CircleHelp, Gauge, RadioTower } from 'lucide-react';
import ResearchLayout from './ResearchLayout';
import { competitors, type CompetitorCategory, RESEARCH_CHECKED_AT } from './research-data';

const categoryOrder: CompetitorCategory[] = ['Когнитивные тренировки', 'Нейрофидбек', 'Носимые устройства', 'Инфраструктура'];

export default function CompetitorsPage() {
  return <ResearchLayout title="Карта конкурентов Kognitika" description="Проверяемая карта когнитивных тренажёров, нейрофидбек-продуктов и wearable-платформ для Kognitika.">
    <section className="research-subhero"><div className="research-container"><p className="research-kicker">Карта рынка · проверено {RESEARCH_CHECKED_AT}</p><h1>Конкуренты:<br /><em>не рейтинг, а разбор механики</em></h1><p>Мы сравниваем точку входа, петлю обратной связи и реальную роль сенсора. Маркетинговые обещания не считаются доказательством эффективности.</p></div></section>
    <section className="research-summary-band"><div className="research-container"><article><Gauge aria-hidden="true" /><strong>Редкая механика</strong><p>Онлайн-адаптация сложности по физиологическому сигналу встречается значительно реже обычного feedback.</p></article><article><RadioTower aria-hidden="true" /><strong>Типичный wearable</strong><p>Большинство продуктов отображает сигнал, вознаграждает состояние или предлагает паузу.</p></article><article><CircleHelp aria-hidden="true" /><strong>Главный вопрос</strong><p>Даёт ли сенсор пользу сверх той же практики и интерфейса без сенсора?</p></article></div></section>
    {categoryOrder.map((category) => {
      const records = competitors.filter((competitor) => competitor.category === category);
      return <section className="research-section research-container competitor-group" key={category}><header className="research-intro"><p>{String(categoryOrder.indexOf(category) + 1).padStart(2, '0')} · категория</p><h2>{category}</h2><span>{category === 'Когнитивные тренировки' ? 'Продукты начинаются с заданий и регулярной практики.' : category === 'Инфраструктура' ? 'SDK и устройства дают сигнал, но продуктовая интерпретация остаётся ответственностью разработчика.' : 'Продукты начинаются с устройства или биологической обратной связи.'}</span></header><div className="competitor-card-grid">{records.map((competitor) => <a href={`/competitors/${competitor.slug}`} key={competitor.slug}><div className="competitor-card-top"><span>{competitor.category}</span><ArrowRight size={18} aria-hidden="true" /></div><h3>{competitor.name}</h3><p>{competitor.summary}</p><dl><div><dt>Точка входа</dt><dd>{competitor.entryPoint}</dd></div><div><dt>Адаптация</dt><dd>{competitor.adaptation}</dd></div></dl><strong>Открыть карточку</strong></a>)}</div></section>;
    })}
    <section className="research-callout"><div className="research-container"><p className="research-kicker">Позиция Kognitika</p><h2>Массовый вход без устройства, заметный wearable-контур для добровольного исследования.</h2><p>Сначала поведенческая адаптация по выполнению задачи. Затем агрегированный контекст от совместимого устройства в shadow-mode. Пользователь не теряет основную функцию при отказе или плохом сигнале.</p><a href="/publications/wearable-eeg-benchmark">Почему нужен shadow-mode <ArrowRight size={16} aria-hidden="true" /></a></div></section>
  </ResearchLayout>;
}
