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
