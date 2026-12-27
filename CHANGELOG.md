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
