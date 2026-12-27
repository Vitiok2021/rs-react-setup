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
