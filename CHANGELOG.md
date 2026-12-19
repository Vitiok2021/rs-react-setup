# Decision log — Character Catalog (Task 2)

## 2026-12-19 — Вибір роутера

- **Did:** Зафіксовано вибір бібліотеки маршрутизації перед встановленням залежностей.
- **Options considered:** React Router vs TanStack Router. Критерії: API для вкладених маршрутів і параметрів, модель завантаження даних, поріг входу, сумісність із майбутніми state/query-бібліотеками. Джерело: `docs/router.md` (Getting Started / API Reference).
- **Decision & justification:** React Router — обрано як найпопулярніший варіант, очікуючи простішого старту (компроміс із ручною перевіркою типів параметрів URL взято до відома).
- **Concepts explained:** Відмінність React Router і TanStack Router щодо типобезпеки параметрів URL та зв'язок із подальшими бібліотеками курсу.
- **TODO:** Встановити пакет роутера згідно з документацією Declarative-режиму.

## 2026-12-19 — Вибір режиму React Router

- **Did:** Зафіксовано режим роботи React Router.
- **Options considered:** Declarative mode vs Data mode. Критерії: розмір додатка, де обробляти стани завантаження та помилок, простота тестування та обсяг нових понять роутера. Джерело: `docs/router.md` (Getting Started, Basic Routing).
- **Decision & justification:** Declarative mode — обрано через меншу кількість додаткових термінів і концепцій роутера (`loader`, `errorElement`) в умовах обмеженого часу до дедлайну.
- **Concepts explained:** Різниця між JSX-маршрутами з фетчингом у компонентах та конфігурацією маршрутів із `loader` (паралель із Resolver в Angular).
- **TODO:** Спроєктувати схему URL і вибрати API для каталогу.

## 2026-12-19 — Вибір схеми URL

- **Did:** Визначено схему адрес (URL) для каталогу, пагінації, пошуку та картки деталей.
- **Options considered:** (1) ID у шляху + сторінка й пошук у query (`/character/5?page=2&search=rick`), (2) сторінка й ID у шляху (`/2/5?search=rick`), (3) усе в query (`/?page=2&search=rick&details=5`). Критерії: зручність поширення посилань, історія браузера, `?page=1` за замовчуванням і маршрут із параметром для `Outlet`. Джерело: `docs/router.md` (URL values, `useSearchParams`, `useParams`).
- **Decision & justification:** Варіант 1 (`/character/:id?page=...&search=...`) — обрано, бо при натисканні на персонажа логічно переходити саме по його ID у шляху, а сторінку й пошук тримати після `?`.
- **Concepts explained:** Різниця між параметром шляху (конкретний персонаж) і параметрами запиту (сторінка та пошук).
- **TODO:** Підтвердити API, увімкнути `BrowserRouter` у `src/main.tsx` і налаштувати базові маршрути.

## 2026-12-19 — Вибір API для каталогу

- **Did:** Зафіксовано API для отримання списку персонажів і картки деталей.
- **Options considered:** Rick & Morty API vs інше безкоштовне API без ключа. Критерії: наявність пагінації, пошуку, окремого ендпоінта за ID та відсутність API-ключа. Джерело: `docs/TASK.md`.
- **Decision & justification:** Rick & Morty API — підтверджено рекомендований у завданні варіант без ключа.
- **Concepts explained:** Роль `BrowserRouter` як провайдера контексту маршрутизації (зв'язок із History API та аналогія з `provideRouter` в Angular).
- **TODO:** Увімкнути `BrowserRouter` у `src/main.tsx` і спланувати сторінки та спільний макет з `Outlet`.

## 2026-12-19 — Каркас маршрутизації та спільний макет

- **Did:** Реалізовано `Layout` (`NavLink` + `Outlet`), `AboutPage`, `NotFoundPage` (`Link`), заглушку `CatalogPage` та дерево маршрутів у `src/App.tsx` (`Routes`, `Route`, `index`, `path="*"`). Перевірено роботу навігації в браузері через `pnpm dev`.
- **Options considered:** Іменований експорт проти `export default`; `Link`/`NavLink` проти звичайних `<a>`. Обрано підхід без перезавантаження сторінки та іменовані експорти компонентів за конвенцією проєкту.
- **Decision & justification:** Побудовано мінімальний робочий каркас із вкладеним `Outlet` і спільним меню перед підключенням API.
- **Concepts explained:** Проп `element` у `<Route>`, `index`-маршрут (аналог `path: ''` в Angular), `path="*"` (аналог `'**'`), різниця між `Link`, `NavLink` і `<a>` та `target="_blank"`.
- **TODO:** Перевірити 404 і зовнішнє посилання на `/about`, підключити Rick & Morty API, пагінацію з `?page=1` за замовчуванням, пошук і праву панель деталей.
