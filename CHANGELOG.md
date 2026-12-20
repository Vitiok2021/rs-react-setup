# Журнал решений — Каталог персонажей (Задание 2)

## 2026-12-19 — Выбор роутера

- **Did:** Зафиксирован выбор библиотеки маршрутизации перед установкой зависимостей.
- **Options considered:** React Router vs TanStack Router. Критерии: API для вложенных маршрутов и параметров, модель загрузки данных, порог входа, совместимость с будущими state/query-библиотеками. Источник: `docs/router.md` (Getting Started / API Reference).
- **Decision & justification:** React Router — выбран как самый популярный вариант, в ожидании более простого старта (компромисс с ручной проверкой типов параметров URL взят к сведению).
- **Concepts explained:** Отличие React Router и TanStack Router в плане типобезопасности параметров URL и связь с последующими библиотеками курса.
- **TODO:** Установить пакет роутера согласно документации Declarative-режима.

## 2026-12-19 — Выбор режима React Router

- **Did:** Зафиксирован режим работы React Router.
- **Options considered:** Declarative mode vs Data mode. Критерии: размер приложения, где обрабатывать состояния загрузки и ошибок, простота тестирования и объем новых понятий роутера. Источник: `docs/router.md` (Getting Started, Basic Routing).
- **Decision & justification:** Declarative mode — выбран из-за меньшего количества дополнительных терминов и концепций роутера (`loader`, `errorElement`) в условиях ограниченного времени до дедлайна.
- **Concepts explained:** Разница между JSX-маршрутами с фетчингом в компонентах и конфигурацией маршрутов с `loader` (параллель с Resolver в Angular).
- **TODO:** Спроектировать схему URL и выбрать API для каталога.

## 2026-12-19 — Выбор схемы URL

- **Did:** Определена схема адресов (URL) для каталога, пагинации, поиска и карточки деталей.
- **Options considered:** (1) ID в пути + страница и поиск в query (`/character/5?page=2&search=rick`), (2) страница и ID в пути (`/2/5?search=rick`), (3) всё в query (`/?page=2&search=rick&details=5`). Критерии: удобство распространения ссылок, история браузера, `?page=1` по умолчанию и маршрут с параметром для `Outlet`. Источник: `docs/router.md` (URL values, `useSearchParams`, `useParams`).
- **Decision & justification:** Вариант 1 (`/character/:id?page=...&search=...`) — выбран, так как при клике на персонажа логично переходить именно по его ID в пути, а страницу и поиск держать после `?`.
- **Concepts explained:** Разница между параметром пути (конкретный персонаж) и параметрами запроса (страница и поиск).
- **TODO:** Подтвердить API, включить `BrowserRouter` в `src/main.tsx` и настроить базовые маршруты.

## 2026-12-19 — Выбор API для каталога

- **Did:** Зафиксирован API для получения списка персонажей и карточки деталей.
- **Options considered:** Rick & Morty API vs другое бесплатное API без ключа. Критерии: наличие пагинации, поиска, отдельного эндпоинта по ID и отсутствие API-ключа. Источник: `docs/TASK.md`.
- **Decision & justification:** Rick & Morty API — подтвержден рекомендованный в задании вариант без ключа.
- **Concepts explained:** Роль `BrowserRouter` как провайдера контекста маршрутизации (связь с History API и аналогия с `provideRouter` в Angular).
- **TODO:** Включить `BrowserRouter` в `src/main.tsx` и спланировать страницы и общий макет с `Outlet`.

## 2026-12-19 — Каркас маршрутизации и общий макет

- **Did:** Реализованы `Layout` (`NavLink` + `Outlet`), `AboutPage`, `NotFoundPage` (`Link`), заглушка `CatalogPage` и дерево маршрутов в `src/App.tsx` (`Routes`, `Route`, `index`, `path="*"`). Проверена работа навигации в браузере через `pnpm dev`.
- **Options considered:** Именованный экспорт против `export default`; `Link`/`NavLink` против обычных `<a>`. Выбран подход без перезагрузки страницы и именованные экспорты компонентов по конвенции проекта.
- **Decision & justification:** Построен минимальный рабочий каркас с вложенным `Outlet` и общим меню перед подключением API.
- **Concepts explained:** Проп `element` в `<Route>`, `index`-маршрут (аналог `path: ''` в Angular), `path="*"` (аналог `'**'`), разница между `Link`, `NavLink` и `<a>` и `target="_blank"`.
- **TODO:** Проверить 404 и внешнюю ссылку на `/about`, подключить Rick & Morty API, пагинацию с `?page=1` по умолчанию, поиск и правую панель деталей.

## 2026-12-19 — Слой запросов к API (список персонажей)

- **Did:** Создан `src/api/charactersApi.ts` с интерфейсами `Character`, `CharacterInfo`, `CharacterResponse` и функцией `fetchCharacters(page, search, signal?)`.
- **Options considered:** Отдельный API-модуль против `fetch` прямо внутри `CatalogPage`. Выбран отдельный модуль (разделение ответственности).
- **Decision & justification:** Вынести сетевую логику, формирование query-параметров через `URLSearchParams` и обработку 404 в один файл, чтобы компонент отвечал только за интерфейс.
- **Concepts explained:** `URLSearchParams` (mutable в отличие от `HttpParams` в Angular), ручная проверка `response.ok` у `fetch`, `throw` вместо `return` для `Error`.
- **TODO:** Подключить чтение параметра `page` из URL в `CatalogPage.tsx`, а затем вызвать `fetchCharacters` и вывести список персонажей.
