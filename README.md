# homework-08

## Описание

Хук `useLocalStorage` с типизацией (TypeScript). Позволяет:

- прочитать значение по ключу из `localStorage`;
- записать новое значение;
- удалить ключ.

Интерфейс:

```ts
const [value, setItem, removeItem] = useLocalStorage("some-key");
```

## Технологии

- React
- Vite
- TypeScript

## Установка и запуск

```bash
npm install
npm run dev
```

## Основные файлы

- src/hooks/useLocalStorage.ts — реализация хука.

- src/Demo.tsx — пример использования.
