'use client';
import { useState } from "react";
import { Filter } from './Filter';

const features = [
  {
    title: "Готово к контейнерам",
    description: "Multi-stage Dockerfile с dev и prod профилями и docker-compose.yml."
  },
  {
    title: "Типобезопасность",
    description: "TypeScript + strict режим, подсказки и автодополнение из коробки."
  },
  {
    title: "Чистая архитектура",
    description: "App Router, общие стили, изолированные секции и компоненты."
  },
  {
    title: "Быстрый старт",
    description: "Минимум зависимостей, понятные скрипты npm и готовая документация."
  }
];

const options = ['All', 'Active', 'Done'];

export function Features() {
  const [selected, setSelected] = useState('All');
  return (
    <section id="features" className="section">
      <div className="container">
        <p className="eyebrow">Что внутри</p>
        <h2>Стартовый набор для лендинга</h2>
        <div className="cards">
          {features.map((feature) => (
            <article key={feature.title} className="card">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>

        <h1>Filter Example</h1>
        <Filter options={options} selected={selected} onSelect={setSelected} />
      <p data-testid="selected-filter">Selected: {selected}</p>
      </div>
    </section>
  );
}

