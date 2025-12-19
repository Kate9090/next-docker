# Next.js Landing + Docker

Готовая заготовка для лендинга на Next.js 14 (App Router) с TypeScript и контейнеризацией.

## Быстрый старт

```bash
nvm use 20          # либо установите Node >= 18
npm install
npm run dev         # http://localhost:3000
```

## Docker

Продакшен-образ (standalone):

```bash
docker build -t next-landing .
docker run -p 3000:3000 next-landing
```

Локальная разработка в контейнере:

```bash
docker compose up --build
```

## Скрипты

- `npm run dev` — dev-сервер Next.js
- `npm run build` — продакшен-сборка
- `npm run start` — запуск собранного приложения
- `npm run lint` — проверка ESLint

## Структура

- `src/app` — App Router, глобальные стили и страницы
- `src/components` — секции лендинга
- `Dockerfile` — multi-stage для продакшена
- `docker-compose.yml` — конфиг для локального dev-контейнера

