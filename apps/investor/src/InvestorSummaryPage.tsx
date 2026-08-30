import { ArrowLeft, ArrowRight, Check, ExternalLink, Mail } from 'lucide-react';
import { useEffect } from 'react';
import './investor-summary.css';

const PRODUCT_URL = 'https://kognitika.ru';
const COMPETITION_REPOSITORY_URL = 'https://github.com/xodapi/kognitika-sber500xdisrupt';

const milestones = [
  ['Регулярность', 'Первые занятия, завершение сессий и возврат на 1 / 7 / 30 день.'],
  ['Готовность платить', 'Интервью, первые оплаты и причины выбора или отказа.'],
  ['Канал привлечения', 'Стоимость привлечения, конверсия и срок окупаемости канала.'],
];

export default function InvestorSummaryPage() {
  useEffect(() => {
    document.title = 'Когнитивный ритм, коротко для инвестора';
    document.querySelector('meta[name="description"]')?.setAttribute('content', 'Короткое описание конкурсного MVP «Когнитивный ритм»: продукт, ключевые проверки и контакт.');
  }, []);

  return <div className="investor-summary-page" id="top">
    <a className="summary-skip" href="#summary-main">К основному содержанию</a>
    <header className="summary-nav"><div className="summary-container summary-nav-inner"><a className="summary-brand" href="/"><span>K</span>KOGNITIKA</a><a className="summary-back" href="/"><ArrowLeft size={16} aria-hidden="true" /> Полная страница</a></div></header>
    <main id="summary-main">
      <section className="summary-hero"><div className="summary-container"><p className="summary-kicker">Sber500xDisrupt 2026 · ранний раунд</p><h1>Когнитивный ритм — короткая практика внимания, памяти и переключения</h1><p>Мобильный MVP проверяет, становится ли понятный микрораунд, результат задачи и следующий шаг поводом вернуться к практике в течение дня.</p><div className="summary-actions"><a href="#contact">Запросить материалы <Mail size={17} aria-hidden="true" /></a><a href={COMPETITION_REPOSITORY_URL} target="_blank" rel="noreferrer">Открыть код MVP <ExternalLink size={17} aria-hidden="true" /></a></div></div></section>
      <section className="summary-section summary-container"><div className="summary-grid"><article><p>Что уже есть</p><h2>Три микро-задания в веб- и мобильном контуре</h2><ul><li><Check />Внимание, рабочая память и переключение</li><li><Check />Серверная валидация ответов и идемпотентный результат</li><li><Check />Ограниченный LLM-контур с честным fallback</li></ul></article><article><p>Что проверяет раунд</p><h2>Станет ли микроформат привычкой и спросом</h2><span>Сначала проверяем возврат к практике и завершение сценария на реальных пользователях. Только затем оцениваем персонализацию, готовность платить и воспроизводимый канал роста.</span></article></div></section>
      <section className="summary-section summary-dark"><div className="summary-container"><p className="summary-kicker">Инвестиционное предложение</p><h2>Ранние инвестиции: 5–10 млн ₽</h2><p>Конвертируемый займ с капом оценки 100 млн ₽.</p><div className="summary-results"><h3>Результат этого раунда</h3>{milestones.map(([title, text], index) => <article key={title}><span>{String(index + 1).padStart(2, '0')}</span><div><strong>{title}</strong><p>{text}</p></div></article>)}</div></div></section>
      <section className="summary-section summary-container"><p className="summary-kicker">Как смотрим на данные</p><h2>Сегодня публичных продуктовых показателей ещё нет.</h2><p className="summary-copy">Вместо декоративных метрик Kognitika публикует показатели только после появления данных, с источником, датой и владельцем. До следующего раунда ключевыми будут регулярность, готовность платить и воспроизводимый канал привлечения.</p></section>
      <section className="summary-contact" id="contact"><div className="summary-container"><p className="summary-kicker">Следующий шаг</p><h2>Материалы и разговор, по запросу</h2><p>Отвечаем в течение одного рабочего дня. Закрытая папка с материалами открывается вручную после короткого знакомства, без публичных ссылок.</p><a href="/#contact">Запросить материалы <ArrowRight size={17} aria-hidden="true" /></a></div></section>
    </main>
  </div>;
}
