# Контекст: «Журнал метеонаблюдений» (ДЗ 6)

## Что это
React (Vite, TS) + NestJS (TS). Одна коллекция items — записи метеонаблюдений.
Хранение — массив в памяти сервиса NestJS. БД, авторизация, деплой, внешние API — запрещены заданием.
Стек: Node 20+, NestJS 11, React 18, Vite 6, TypeScript 5 (strict).

## Контракт (не менять)
- Observation: id (uuid, сервер), station (строка 1–100, trim), temperature (число −90…+60), createdAt (ISO, сервер).
- Клиент → /api/items; Vite proxy срезает /api → NestJS /items.
- NestJS: порт 3000; GET /items → 200 + массив; POST /items → 201 + запись; невалидное тело → 400, массив не меняется.
- Vite: порт 5173; правило proxy в client/vite.config.ts задано — не трогать.

## Правила кода
- React: функциональные компоненты + хуки; App — страница (загрузка/ошибка/список), ObservationForm, ObservationList.
- NestJS: ItemsModule + ItemsController + ItemsService (массив в сервисе), DTO + ValidationPipe (whitelist, transform), @Transform trim для station.
- fetch: HTTP-ошибки через response.ok; сетевой сбой (TypeError) — в catch.
- Комментарии и сообщения UI — на русском.

## Структура
server/src/{main.ts, app.module.ts, items/{items.module.ts, items.controller.ts, items.service.ts, observation.ts, dto/create-observation.dto.ts}}
client/src/{main.tsx, App.tsx, api.ts, types.ts, index.css, components/{ObservationForm.tsx, ObservationList.tsx}}

## Ограничения для ассистента
- Меняй только файлы текущего запроса; показывай дифф и жди подтверждения.
- Не добавляй зависимости без явной просьбы. Не трогай vite.config.ts, .gitignore, README.md, QWEN.md.
- Не выполняй git-команды и не удаляй файлы без подтверждения.
- Не создавай БД, Docker, CI, .env с секретами.