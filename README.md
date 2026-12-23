# Журнал метеонаблюдений (ДЗ 6)

Учебное fullstack-приложение: страница журнала метеонаблюдений на **React (Vite, TypeScript)** и сервер на **NestJS (TypeScript)**. Записи хранятся в массиве в памяти сервиса NestJS — без базы данных, авторизации и деплоя.

## Стек

- Node.js 20+
- NestJS 11 (сервер, порт `3000`)
- React 18 + Vite 6 (клиент, порт `5173`)
- TypeScript 5 (strict)

## Возможности

- Загрузка списка наблюдений с состояниями «Загрузка…» и сообщениями об ошибках (HTTP и сетевые сбои).
- Форма добавления записи: станция и температура; запись появляется в списке из ответа сервера, без перезагрузки страницы.
- Поиск по названию станции: фильтрация на клиенте по уже загруженному списку, счётчик «Показано X из Y», отдельное сообщение при пустом результате поиска.
- После добавления записи поиск сбрасывается.
- Валидация на сервере через DTO и `ValidationPipe`: невалидное тело → `400`, массив не меняется.

## Контракт

Запись `Observation`:

| Поле          | Тип    | Описание                          |
| ------------- | ------ | --------------------------------- |
| `id`          | string | uuid, генерирует сервер           |
| `station`     | string | 1–100 символов, trim              |
| `temperature` | number | число от −90 до +60               |
| `createdAt`   | string | ISO-дата, генерирует сервер       |

Эндпоинты сервера:

- `GET /items` → `200` + массив записей (новые записи — в начале списка).
- `POST /items` с телом `{ station, temperature }` → `201` + созданная запись; невалидное тело → `400`.

Клиент ходит в `/api/items`; proxy в `client/vite.config.ts` срезает `/api` и перенаправляет запросы в NestJS (`/items`).

## Структура проекта

```
server/
  src/
    main.ts                        # запуск NestJS, порт 3000, ValidationPipe (whitelist, transform)
    app.module.ts
    items/
      items.module.ts
      items.controller.ts          # GET /items, POST /items
      items.service.ts             # массив в памяти, randomUUID, createdAt
      observation.ts               # интерфейс Observation
      dto/create-observation.dto.ts
client/
  index.html
  vite.config.ts                   # proxy /api → http://localhost:3000
  src/
    main.tsx
    App.tsx                        # состояния загрузки/ошибки/списка, поиск
    api.ts                         # fetch, проверка response.ok
    types.ts
    index.css
    components/
      ObservationForm.tsx
      ObservationList.tsx
      SearchBar.tsx
docs/screenshots/                  # скриншоты работы приложения
```

## Запуск

Сервер:

```bash
cd server
npm install
npm run start:dev   # http://localhost:3000
```

Клиент (в отдельном терминале):

```bash
cd client
npm install
npm run dev         # http://localhost:5173
```

Открыть в браузере `http://localhost:5173`.

## Этапы разработки

### P0 — каркас (`f713a12`, `18b3efd` — chore: каркас)

- `package.json` и `tsconfig.json` для `server/` и `client/`.
- `client/vite.config.ts` с proxy `/api` → `http://localhost:3000` (срезание `/api`).
- `client/index.html`, `src/main.tsx`, `src/types.ts`, `src/index.css`.
- `.gitignore` (`node_modules`, `dist`, `.qwen/`, `.env`), `docs/screenshots/.gitkeep`, `QWEN.md`.
- Серверная логика и компоненты на этом шаге не создавались.

### P1 — страница клиента (`6cb20b8` — feat(client): страница, форма и список)

- `App.tsx`: загрузка `GET /api/items`, состояния загрузки/ошибки/списка.
- `ObservationForm.tsx`: поля `station` и `temperature`, `POST /api/items`, добавление записи в список из ответа сервера без перезагрузки.
- `ObservationList.tsx`: пустое состояние и список записей.
- `api.ts`: HTTP-ошибки через `response.ok`, сетевые сбои (`TypeError`) — в `catch`.
- Стили формы, списка и сообщений в `index.css`. Сообщения UI на русском.

### P2 — сервер NestJS (`c896e34` — feat(server): ItemsModule/Controller/Service + DTO)

- `ItemsModule` + `ItemsController` + `ItemsService`: коллекция записей в массиве в памяти сервиса.
- `GET /items` → `200` + массив; `POST /items` → `201` + запись с `id` (`randomUUID`) и `createdAt`.
- DTO + `ValidationPipe` (`whitelist`, `transform`): `station` — строка, не пустая после trim, ≤100 символов (`@Transform` trim); `temperature` — число −90…+60. Невалидное тело → `400`, массив не меняется.
- Новые записи добавляются в начало списка.
- `main.ts` (порт 3000) и `app.module.ts`.

### Дополнение 3 — поиск (`61e1ef5` — feat(client): поиск по станции и счётчик)

- `SearchBar.tsx`: поле поиска по названию станции и счётчик «Показано X из Y».
- Фильтрация на клиенте по уже загруженному списку (без учёта регистра, без новых запросов к серверу).
- Отдельное сообщение при пустом результате поиска: «По запросу «…» ничего не найдено.»

### Дополнение 4 — сброс поиска (`bbfd668` — fix(client), ручная правка)

- После добавления записи поле поиска очищается (`setQuery('')` в `handleCreated`).

## Проверки

- Клиент: `tsc --noEmit` — без ошибок.
- Сервер: `npm run build` — без ошибок; контракт проверен curl-запросами: `200`/`201`/`400`, trim станции, uuid и ISO-дата, порядок «новые в начале», отбрасывание лишних полей (whitelist), неизменность массива при невалидных телах.
