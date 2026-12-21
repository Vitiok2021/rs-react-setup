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

## 2026-12-20 — Пагинация из URL и хук useCharacters

- **Did:** Реализованы компонент `Pagination`, хук `useCharacters` (запрос списка с отменой через `AbortController`) и чтение/нормализация `?page=1` в `CatalogPage` с заменой записи истории (`replace: true`). Базовые E2E-проверки в CI (`e2e`) проходят.
- **Options considered:** Локальный state страницы против query-параметра `?page=`; хранение флага `isLoading` в отдельном `useState` против вычисляемого состояния через сравнение ключа загруженных данных.
- **Decision & justification:** URL выступает единственным источником правды (требование задания для шаринга ссылок и истории браузера), а `isLoading` вычисляется из сравнения ключей для избежания лишних состояний.
- **Concepts explained:** Отмена устаревших запросов через `AbortController` при переключении страниц, нормализация некорректного `?page=` без засорения истории браузера.
- **TODO:** Добавить поиск в URL (`Feature 5`).

## 2026-12-20 — Поиск в URL и декомпозиция useCatalogParams

- **Did:** В `useCharacters` добавлен параметр `search`, составной строковый ключ `requestKey` (связка `page` и `search`) и английский текст резервной ошибки `Failed to load characters`. Вся работа с query-параметрами (`page`, `search`, `setPage`, `setSearch`) вынесена в `src/hooks/useCatalogParams.ts`. Создан `src/components/SearchForm.tsx` и подключен в `CatalogPage.tsx` с пропсом `key={search}`.
- **Options considered:** Хранить логику URL и формы прямо в `CatalogPage` против выноса в отдельный хук `useCatalogParams`; синхронизировать поле поиска с URL через `useEffect` против сброса компонента через `key={search}`.
- **Decision & justification:** Вынесен `useCatalogParams`, потому что `CatalogPage` уже уперся в лимит 50 строк линтера; сброс формы через `key={search}` выбран как более короткий вариант без лишнего эффекта.
- **Concepts explained:** Составной ключ запроса (чтобы загрузка отображалась и при смене поиска на первой странице), Temporal Dead Zone для `const`, сравнение примитивов по значению в зависимостях `useEffect`, сохранение других query-параметров через копию `URLSearchParams` и удаление пустого `search`.
- **TODO:** Исправить `initialValue` в `CatalogPage.tsx`, прогнать `pnpm format:fix && pnpm lint`, проверить поиск в браузере и перейти к `Feature 4` (панель деталей `/character/:id` через `Outlet`).

## 2026-12-20 — Панель деталей персонажа и вложенный маршрут (Outlet)

- **Did:** Реализованы `fetchCharacterById` в `src/api/charactersApi.ts`, хук `useCharacterDetails` (с отменой запросов через `AbortController` и сбросом `character` при ошибке), страница `src/pages/CharacterDetailsPage.tsx`, вложенный маршрут `character/:id` под безпутевым маршрутом `CatalogPage` в `src/App.tsx`, ссылки на персонажей и `Outlet` в `src/pages/CatalogPage.tsx`.
- **Options considered:** Отдельная страница деталей вместо каталога против вложенного маршрута через `Outlet`; `if/else` в разметке против тернарного оператора; прямое переиспользование `search` из `useLocation` в `CatalogPage` против обращения через `location.search`.
- **Decision & justification:** Выбран безпутевый маршрут-обертка над `CatalogPage` с `index` (`element={null}`) и дочерним `character/:id`, чтобы список и карточка деталей жили одновременно; в `CatalogPage` использовано `location.search`, чтобы избежать конфликта имен с `search` из `useCatalogParams`.
- **Concepts explained:** Отличие `index`-маршрута (конечного листа) от маршрута-обертки с `Outlet`, работа `useParams` и `useLocation` (сравнение с `ActivatedRoute` в Angular), выражения вместо инструкций `if/else` в JSX и фрагменты для возврата нескольких тегов из ветки тернарного оператора.
- **TODO:** Прогнать `pnpm format:fix && pnpm lint`, проверить сценарии деталей в браузере, добавить минимальные стили боковой панели (master-detail layout) и зафиксировать изменения коммитом; тестирование перенести на следующий этап.

## 2026-12-21 — Карточки каталога, master-detail макет и фикс NavLink

- **Did:** В `CatalogPage.tsx` добавлены изображение, статус и вид персонажа в карточки списка, пагинация вынесена над сеткой (`catalog-layout`), удален лишний фрагмент (`oxlint`), в `Layout.tsx` на `NavLink` каталога добавлен проп `end`, чтобы на `/about` не подсвечивались оба пункта меню. В `src/index.css` добавлены стили для сетки master-detail, карточек, панели деталей, формы поиска и пагинации.
- **Options considered:** Самостоятельная верстка против генерации CSS через AI при жестком лимите времени перед дедлайном; оставлять `NavLink` без `end` против точного совпадения пути.
- **Decision & justification:** Стили (`src/index.css`) сгенерированы с помощью AI по явному запросу пользователя, чтобы успеть закрыть обязательные требования и тестирование до дедлайна. Проп `end` добавлен для корректной подсветки активной ссылки меню.
- **Concepts explained:** Как `NavLink` сравнивает только `pathname` без query-параметров (аналогия с `routerLinkActiveOptions: { exact: true }` в Angular), почему `rickandmortyapi.com` возвращает `429 Too Many Requests` (в консоли браузера выглядит как CORS / `Failed to fetch`) и как это влияет на стабильность тестов.
- **TODO:** Покрыть проект юнит-тестами (Vitest + RTL) и E2E-тестами (Playwright).

## 2026-12-21 — Юнит-тесты (Vitest + RTL) и E2E-стратегия (Playwright)

- **Did:** Добавлены юнит-тесты в `src/api/charactersApi.test.ts` (7 тестов) и расширен `src/App.test.tsx` (8 тестов с `MemoryRouter` и `initialEntries`), а также заменен смоук-тест в `e2e/example.spec.ts` на 4 сценария (пагинация + `Back`, поиск со сбросом на `page=1`, открытие/закрытие деталей с сохранением query-параметров, страница 404). Достигнуто покрытие Vitest (v8): Statements `96.07%`, Branches `82.6%`, Functions `100%`, Lines `98%` (пороги: `80%` для statements/lines и `50%` для branches/functions).
- **Options considered:** (1) Запросы к реальному Rick & Morty API против мокирования (`vi.spyOn(globalThis, 'fetch')` в Vitest и `page.route` в Playwright); (2) inline-сценарии против Page Object для E2E.
- **Decision & justification:** Выбрано мокирование сети (включая SVG data-URI заглушку для аватаров в E2E), поскольку живой API возвращает `429 Too Many Requests` и вызывает нестабильные (flaky) тесты. Для 4 базовых E2E-сценариев выбраны inline-сценарии без лишней абстракции Page Object.
- **AI usage (прозрачность):** Из-за нехватки времени до дедлайна код тестовых файлов (`src/api/charactersApi.test.ts`, `src/App.test.tsx`, `e2e/example.spec.ts`), как и CSS-стили, был сгенерирован с помощью AI-ассистента по утвержденным требованиям и стратегиям без передачи чувствительных данных. Подробный разбор сгенерированных тестов запланирован перед сессией код-ревью с ментором.
- **TODO:** Прогнать `pnpm build && pnpm exec playwright test` и `pnpm format:fix && pnpm lint`, выполнить финальный коммит и пуш, проверить деплой (прямое открытие и обновление страниц `/character/2?page=2` и `/about`), а перед встречей с ментором разобрать структуру сгенерированных тестов.
