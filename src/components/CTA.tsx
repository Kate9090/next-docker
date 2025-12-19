export function CTA() {
  return (
    <section id="cta" className="section cta">
      <div className="container cta__inner">
        <div>
          <p className="eyebrow">Начнем прямо сейчас</p>
          <h2>Запустите проект в два шага</h2>
          <p className="lead">
            Поднимите dev-контейнер и публикуйте продакшен-образ одной командой.
          </p>
        </div>
        <div className="steps">
          <div className="step">
            <span className="step__label">01</span>
            <p>Установите зависимости: `npm install`</p>
          </div>
          <div className="step">
            <span className="step__label">02</span>
            <p>Соберите образ: `docker build -t next-landing .`</p>
          </div>
          <div className="step">
            <span className="step__label">03</span>
            <p>Запустите: `docker run -p 3000:3000 next-landing`</p>
          </div>
        </div>
      </div>
    </section>
  );
}

