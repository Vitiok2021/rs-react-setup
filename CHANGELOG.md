# Decision log — Mini-shop (Task 3)

## 2026-12-25 — Session 1: Настройка и решения (`state-management_Vitiok2021`)

### Выполнено

- Создана ветка `state-management_Vitiok2021` от `state-management`.
- Установлены зависимости (`pnpm i`), настроен Husky.
- Изучены `TASK.md`, `docs/state-management.md` и структура `src/`.

### Решения

1. **Стейт-менеджер: Zustand** (вместо Redux Toolkit) — проще, меньше шаблонного кода, подходит под ограниченные сроки; поддерживает селекторы и иммутабельные обновления. Учтена связка для Task 4: Zustand → TanStack Query (Redux Toolkit → RTK Query).
2. **Источник данных: FakeStore API** (вместо `products.json`) — практика с реальным асинхронным API (потребуются состояния загрузки/ошибок и моки в тестах).
3. **Структура стора: 2 отдельных стора** (`products` и `cart`) — разделение ответственности (SRP) и сохранение в `localStorage` только для корзины.

### Использование AI

- Нейтральное сравнение вариантов и пошаговый коучинг (решения принимал сам, код пишу самостоятельно).

### Дальше

- Установить `zustand` (`pnpm add zustand`) и создать `src/api/productsApi.ts`.

## 2026-12-27 — Session 2: API и стор товаров

### Выполнено

- Установлен `zustand`.
- Создан `src/api/productsApi.ts`: интерфейс `Product` и функция `fetchProducts` (с `AbortSignal`, проверкой `response.ok` и статусом HTTP в ошибке).
- Создан `src/stores/useProductsStore.ts`: интерфейс `ProductsState`, стор на Zustand (каррированная форма `create`) и асинхронный `loadProducts` с `try/catch` и проверкой `instanceof Error`.

### Дальше

- Создать стор корзины `useCartStore` с сохранением в `localStorage`.

## 2026-12-27 — Session 3: Стор корзины

### Выполнено

- Создан `src/stores/useCartStore.ts`:
  - Интерфейсы `CartItem` (композиция `Product` и `quantity`) и `CartState`.
  - Реализованы 4 иммутабельных метода: `addItem` (добавление или увеличение `quantity` на 1), `removeItem` (удаление через `filter`), `updateQuantity` (обновление через `map` с удалением при `quantity <= 0`) и `clearCart` (очистка `items`).
  - Подключён middleware `persist` из `zustand/middleware` (ключ `'cart-storage'`) для сохранения корзины в `localStorage`.

### Решения

1. **Производное состояние (Derived State):** общая сумма и количество товаров не хранятся отдельными полями в сторе, а будут вычисляться из `items` (принцип Single Source of Truth — без риска рассинхрона).
2. **Иммутабельность и функциональный `set`:** методы, зависящие от текущего списка (`addItem`, `removeItem`, `updateQuantity`), используют колбек `set((state) => ...)` и создают новые массивы/объекты (`map`, `filter`, spread); `clearCart` передаёт объект напрямую.
3. **Ранний выход (guard clause) в `updateQuantity`:** при `quantity <= 0` позиция сразу удаляется через `filter` за один атомарный вызов `set`.
4. **Сохранение через `persist`:** применён паттерн Декоратор (`persist` с ключом `'cart-storage'`); в `localStorage` сериализуется только `items`, а методы сохраняются при слиянии состояния после перезагрузки.

### Дальше

- Подключить `useProductsStore` и `useCartStore` к компонентам, добавить селекторы и вычисление общей суммы и количества товаров из `items`.

## 2026-12-27 — Session 4: Рефакторинг и настройка роутинга

### Выполнено

- Удалены лишние блоки `else` после `return` в `src/stores/useCartStore.ts` (коммит `cd30ac7`, `oxlint`: 0 предупреждений и 0 ошибок).
- Установлен `react-router` (`8.5.5`).
- В `src/main.tsx` корневой компонент `App` обёрнут в `BrowserRouter` внутри `StrictMode`.

### Решения

1. **Библиотека роутинга: React Router v8** (вместо TanStack Router или ручного переключения) — стандарт в React-экосистеме и ближайший аналог Angular Router (`Outlet`, `NavLink`); установлен единый пакет `react-router` в декларативном режиме (Declarative Mode).
2. **Тип роутера: `BrowserRouter`** (вместо `HashRouter`, паттерн Стратегия) — чистые URL без `#` (History API) и уже знакомый подход из предыдущего задания. Для деплоя на GitHub Pages потребуется настроить `basename` под имя репозитория и перенаправление через `404.html`.

### Дальше

- Создать контекст темы через Context API (`ThemeContext`) и зафиксировать обоснование разделения Context vs Zustand.

## 2026-12-27 — Session 5: Тема через Context API и обоснование Context vs Store

### Выполнено

- Создан `src/context/ThemeContext.tsx`: тип `Theme`, интерфейс `ThemeContextValue`, контекст `ThemeContext`, провайдер `ThemeProvider` (с функциональным обновлением в `toggleTheme` и синхронизацией атрибута `data-theme` на `document.documentElement` через `useEffect`) и кастомный хук `useTheme` с проверкой fail-fast.
- В `src/main.tsx` компонент `App` обёрнут в `ThemeProvider` внутри `BrowserRouter`, подключён `src/index.css`.
- Создан `src/index.css` с базовыми CSS-переменными (`--bg`, `--text`, `--card-bg`) для светлой и тёмной темы (`[data-theme='dark']`).

### Решения

1. **Context vs Store (обоснование для Feature 6):**
   - **Тема → React Context:** переключение происходит редко и нужно всему дереву — отсутствие селективных подписок здесь не создаёт лишних перерисовок.
   - **Корзина → Zustand:** корзина меняется часто (добавление, удаление, изменение количества). Context не умеет подписывать компоненты только на часть значения, поэтому перерисовывались бы все потребители. Zustand даёт селекторы и частичные обновления (например, шапка читает только количество и сумму).
2. **Тема через CSS-переменные:** React меняет только атрибут `data-theme` в `useEffect` (единственная разрешённая `TASK.md` работа с DOM), а цвета переключает сам CSS без сторонних UI-библиотек.

### Дальше

- Спроектировать компоненты и маршруты (общий layout/шапка с `NavLink`, переключателем темы и сводкой корзины, страницы каталога и корзины) и начать их реализацию.

## 2026-12-27 — Session 6: Layout, роутинг и страница каталога

### Выполнено

- Создан `src/components/Layout.tsx`: общая оболочка с `NavLink` (с пропом `end` для `/`), `Outlet`, кнопкой переключения темы (`useTheme`) и постоянной сводкой корзины (селектор `state.items` из `useCartStore`, вычисляемые `totalCount` и `totalPrice` через `reduce` с форматированием `toFixed(2)`).
- Обновлён `src/App.tsx`: настроены `Routes` с безпутевым родительским маршрутом `<Route element={<Layout />}>`, дочерним `index` для `CatalogPage` и временной заглушкой `<h1>Cart</h1>` на маршруте `cart`.
- Создан `src/pages/CatalogPage.tsx`: отдельные селекторы из `useProductsStore` (`products`, `isLoading`, `error`, `loadProducts`) и `useCartStore` (`addItem`), загрузка товаров в `useEffect`, ранние возвраты для состояний загрузки и ошибки, рендер сетки карточек через `map` с `key={product.id}`, `alt` у изображений, ценой с `toFixed(2)` и кнопкой добавления в корзину.
- В `src/index.css` добавлены адаптивные стили каталога (`.catalog*`) с использованием существующих CSS-переменных темы.

### Решения

1. **Каркас и сводка корзины (Layout Route):** выбраны маршруты `/` и `/cart` с постоянным выводом сводки корзины в шапке (`sticky`-позиционирование будет дооформлено в CSS) вместо отдельной плавающей плашки.
2. **Атомарные селекторы Zustand:** каждое поле и действие читается отдельным селектором, чтобы компоненты не подписывались на весь стор и не перерисовывались без причины; производные итоги считаются из `items`.
3. **Guard clauses и `useEffect`:** состояния загрузки и ошибки вынесены ранними выходами до основного `return`, а вызов `loadProducts()` обёрнут в блок `{}` внутри `useEffect`, чтобы не возвращать `Promise`.

### Дальше

- Реализовать `src/pages/CartPage.tsx` и подключить к маршруту `/cart`.
- Добавить CSS для липкой (`sticky`) шапки и страницы корзины.
- Написать юнит-тесты (Vitest + RTL), E2E-тесты (Playwright), настроить деплой на GitHub Pages и открыть PR.

## 2026-12-27 — Session 7: Страница корзины и стили

### Выполнено

- Создан `src/pages/CartPage.tsx`: отдельные селекторы из `useCartStore` (`items`, `removeItem`, `updateQuantity`, `clearCart`), вычисляемая сумма `totalPrice` через `reduce`, ранний возврат для пустой корзины со ссылкой `Link` на `/`, список позиций с `key={item.product.id}`, кнопками `-`/`+`, удалением позиции и очисткой корзины.
- Обновлён `src/App.tsx`: маршрут `cart` подключён к `CartPage`.
- В `src/index.css` добавлены адаптивные стили корзины (`.cart*`) с использованием CSS-переменных темы.

### Решения

1. **Инвариант количества в сторе:** компонент вызывает `updateQuantity(id, quantity - 1)` напрямую, а удаление при `quantity <= 0` остаётся ответственностью `useCartStore`.
2. **Единый источник истины:** `totalPrice` снова вычисляется из `items` через `reduce` (как в шапке), чтобы сумма не рассинхронизировалась.

### Дальше

- Написать юнит-тесты (Vitest + RTL) с покрытием V8 и E2E-тесты (Playwright).
- Настроить деплой на GitHub Pages (`base`, `basename`, `404.html`) и открыть PR.

## 2026-12-28 — Session 8: Декомпозиция CartItem и фиксация smoke-теста

### Выполнено

- Создан презентационный компонент `src/components/CartItem.tsx` с интерфейсом `CartItemProps` (`item`, `onUpdate`, `onRemove`) и алиасом типа `CartItem as CartItemData` (паттерн Container / Presentational, SRP).
- Обновлён `src/pages/CartPage.tsx`: разметка позиции вынесена в `<CartItem key={item.product.id} ... />`, чтобы уложиться в лимит `oxlint` (`max-lines-per-function`: ≤ 50 строк).
- Актуализирован стартовый тест `src/App.test.tsx`: добавлены обёртки `MemoryRouter` и `ThemeProvider`, замокан `fetchProducts` через `vi.mock`, проверка переведена на асинхронный `findByRole` для заголовка `Catalog`.

### Решения

1. **Вынос `CartItem` вместо `ProductCard` или отдельных кнопок:** `CatalogPage` уже укладывается в лимит правил, а вынос одних кнопок нарушил бы связность строки корзины. `CartItem` формирует естественную границу ответственности (и в будущем удобную точку для `React.memo`).
2. **`key` остаётся в родителе (`CartPage`):** React сопоставляет элементы списка на уровне `map` в родительском компоненте во время Reconciliation.

### Дальше

- Написать юнит-тесты (Vitest + RTL) с покрытием V8 и E2E-тесты (Playwright).
- Настроить деплой на GitHub Pages (`base`, `basename`, `404.html`) и открыть PR.

## 2026-12-28 — Session 9: Интеграционные тесты (Vitest + RTL) и E2E-тесты (Playwright)

### Выполнено

- Расширен `src/App.test.tsx` (3 теста, изоляция состояния в `beforeEach` через `localStorage.clear()` и `useCartStore.getState().clearCart()`):
  - проверка стартового заголовка `Catalog`;
  - сквозной сценарий: двойное добавление товара (`20.00`), переключение темы `dark`/`light` (`data-theme`), переход на `/cart`, увеличение/уменьшение количества (`Total Price: $30.00` / `$20.00`) и удаление товара (`cart is empty`);
  - проверка ошибки загрузки (`Network error`) через `vi.mocked(fetchProducts).mockRejectedValueOnce`.
- Вынесен хелпер `renderApp` и добавлен флаг `u` в регулярные выражения в `src/App.test.tsx` (устранены предупреждения `oxlint`: `max-lines-per-function` и `require-unicode-regexp`).
- Обновлён `e2e/example.spec.ts`:
  - в smoke-тесте селектор заголовка заменён на `/Catalog/iu`;
  - добавлен сценарий `cart persistence and theme toggle journey` с перехватом `**/products` через `page.route` (добавление, переключение темы, изменение количества, проверка сохранения корзины после `page.reload()` и удаление товара);
  - для `Total Price: ...` добавлен `{ exact: true }`, чтобы избежать конфликта strict mode со сводкой в шапке.
- Проверены покрытие (`pnpm coverage`: Stmts `94.38%`, Branch `77.27%`, Funcs `97.77%`, Lines `94.2%` — выше порогов CI 80% / 50%) и финальный прогон `pnpm format:fix && pnpm exec oxlint && pnpm e2e` (`oxlint`: 0 ошибок и 0 предупреждений, Playwright: 2 passed).

### Решения

1. **Black-box подход в тестах:** проверки строятся на видимом тексте, доступных ролях (`heading`, `button`, `link`), `aria-label` и атрибуте `data-theme`, без обращения к внутреннему состоянию сторов и контекста. Тест с ошибкой API поставлен последним, чтобы состояние `error` в `useProductsStore` не влияло на предыдущие тесты.
2. **Network Stubbing в E2E (`page.route`):** вместо реального FakeStore API используется перехват запроса на уровне браузера — тесты быстрые, стабильные и не зависят от доступности внешней сети.
3. **Точное совпадение в Playwright (`{ exact: true }`):** `getByText` в Playwright ищет подстроку по умолчанию, поэтому точный матч отделяет итог в корзине от сводки в шапке.
4. **Достаточное покрытие без погони за 100%:** общие пороги CI перекрыты с запасом; редкие защитные ветки (`ThemeContext` fail-fast, не-`Error` в `useProductsStore`, крайние ветки `useCartStore`) оставлены вне этого шага.

### Дальше

- Настроить деплой на GitHub Pages (`base`, `basename`, перенаправление через `404.html`), проверить CI и открыть PR в `state-management`.

## 2026-12-28 — Session 10: Деплой на GitHub Pages

### Выполнено

- В `src/main.tsx` для `BrowserRouter` добавлен `basename={import.meta.env.BASE_URL}`.
- Выполнена сборка `MSYS_NO_PATHCONV=1 pnpm exec vite build --base=/rs-react-setup/` и скопирован `dist/index.html` в `dist/404.html` для корректной работы History API при перезагрузке маршрутов.
- Папка `dist` опубликована в ветку `gh-pages` через `pnpm dlx gh-pages -d dist`.
- Проверена работа приложения по адресу `https://vitiok2021.github.io/rs-react-setup/`.

### Решения

1. **`--base` только при сборке деплоя (не в `vite.config.ts`):** локальный запуск и E2E-тесты Playwright продолжают работать на корневом пути `/` без поломок.
2. **Публикация в существующую ветку `gh-pages`:** в настройках репозитория уже включён режим `Deploy from a branch` (`gh-pages`), поэтому новые workflow-файлы не создавались.
3. **`dist/404.html`:** копия `index.html` позволяет GitHub Pages отдавать SPA-оболочку при обновлении `/cart` вместо ошибки 404.

### Дальше

- Открыть PR из `state-management_Vitiok2021` в `state-management` с живой ссылкой в описании.
