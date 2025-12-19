export function Hero() {
  return (
    <section className="section hero">
      <div className="container hero__grid">
        <div>
          <p className="eyebrow">Лендинг на Next.js</p>
          <h1>Быстрый старт продукта под Docker</h1>
          <p className="lead">
            Готовая заготовка с современным стеком, продуманной версткой и
            контейнеризацией. Настройка занимает минуты, а не часы.
          </p>
          <div className="actions">
            <a className="button primary" href="#cta">
              Запустить демо
            </a>
            <a className="button ghost" href="#features">
              Подробнее
            </a>
          </div>
          <div className="statline">
            <div>
              <strong>Node 20</strong>
              <span>готово к продакшену</span>
            </div>
            <div>
              <strong>Docker</strong>
              <span>multi-stage образ</span>
            </div>
            <div>
              <strong>Next 14</strong>
              <span>App Router + TS</span>
            </div>
          </div>
        </div>
        <div className="glass-panel">
          <div className="badge">Live Preview</div>
          <div className="panel-body">
            <h3>Dev → Prod</h3>
            <ul className="checklist">
              <li>Команда `npm run dev` в контейнере</li>
              <li>Сборка `next build` в отдельном слое</li>
              <li>Легковесный runtime с `server.js`</li>
              <li>Оптимизированный вывод в `standalone`</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

