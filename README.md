# Bubble Hotel v2

Проект создан с использованием Vite, React и Tailwind CSS v4.1.

## Установка

```bash
bun install
```

## Запуск dev сервера

```bash
bun run dev
```

## Сборка для продакшена

```bash
bun run build
```

## Структура проекта

```
bubblehotelv2/
├── public/
│   └── images/          # Изображения из Figma
├── src/
│   ├── components/
│   │   └── HeroSection.jsx  # Главный компонент Hero Section
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css       # Глобальные стили и импорт Tailwind
├── vite.config.js
└── package.json
```

## Особенности

- **Vite** - быстрый сборщик и dev сервер
- **React 18** - современный UI фреймворк
- **Tailwind CSS v4.1** - utility-first CSS фреймворк
- **Адаптивный дизайн** - компоненты оптимизированы для различных экранов

## Шрифты

Для правильного отображения шрифтов необходимо:
1. Установить шрифты TT Chocolates Trl и Blauer Nue
2. Или добавить их в директорию `public/fonts/` и обновить пути в `src/index.css`

## Примечания

- Изображения загружены из Figma в `public/images/`
- Компонент HeroSection полностью соответствует дизайн-макету
- Используются точные размеры и отступы из Figma

