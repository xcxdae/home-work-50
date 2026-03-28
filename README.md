# React Memoization Demo

Цей проєкт демонструє використання мемоізації в React за допомогою `useMemo` та `useCallback`.

## Що робить проєкт

1. **ExpensiveCalculation** - показує, як `useMemo` зменшує кількість непотрібних обчислень при зміні стану.
2. **CounterParent / Counter** - показує, як `useCallback` запобігає створенню нових функцій при кожному рендері.

## Технології

- React 18+
- Vite
- JavaScript (ES6+)

## Запуск проєкту

1. Встановіть залежності:

```bash
npm install
```

npm run dev

## Структура проєкту

src/
├─ components/
│ ├─ ExpensiveCalculation.jsx
│ └─ Counter.jsx
├─ App.jsx
├─ main.jsx
└─ index.css
