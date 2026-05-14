# Studio — конструктор сайтов

Drag-n-drop конструктор страниц на Next.js 14 (App Router) + React + Tailwind CSS.
Это **MVP первого PR**: визуальный редактор, базовые блоки, адаптивное превью.

Это отдельный проект внутри монорепозитория, не пересекается с Vue/Frappe-кодом
в директориях `frontend/` и `builder/`.

## Структура

```
studio/
├── app/
│   ├── page.tsx          # лендинг со ссылками на /editor и /preview
│   ├── editor/page.tsx   # визуальный редактор
│   ├── preview/page.tsx  # превью страницы (desktop/tablet/mobile)
│   └── layout.tsx
├── components/
│   ├── editor/           # тулбар, библиотека блоков, холст, панель свойств
│   └── blocks/           # рендерер блоков (используется и в редакторе, и в preview)
└── lib/
    ├── types.ts          # типы блоков и страницы
    ├── blocks.ts         # реестр блоков и фабрики
    ├── store.ts          # zustand-стор с историей undo/redo + persist в localStorage
    └── utils.ts
```

## Что есть

- 9 блоков: Section, Container, Columns, Heading, Text, Button, Image, Spacer, Divider.
- Drag-n-drop из библиотеки на холст, между блоками, внутрь контейнеров (@dnd-kit).
- Левая панель — библиотека блоков по категориям (Раскладка, Контент, Медиа, Интерактив).
- Центр — холст с реальным рендерингом, выделение блока кликом, hover-обводка,
  кнопки дублирования и удаления.
- Правая панель — свойства выбранного блока (специфичные + общие стили).
- Верхний тулбар — переключение viewport (desktop/tablet/mobile), Undo/Redo (Ctrl+Z /
  Ctrl+Shift+Z), кнопка превью, имя страницы, сброс к стартовому шаблону.
- Адаптивный превью на отдельной странице `/preview`. Колонки автоматически
  сворачиваются на tablet/mobile.
- Сохранение состояния в `localStorage` через zustand persist.
- Стартовая страница-шаблон при первом запуске.

## Что НЕТ (следующие PR)

- CMS — коллекции и динамические страницы.
- Формы и сбор данных.
- Публикация / экспорт статического HTML / деплой.
- Бэкенд для хранения страниц (сейчас только `localStorage`).
- Multipage / роутинг страниц внутри редактора.
- Загрузка медиа / хранилище изображений.

## Локальный запуск

```bash
cd studio
npm install
npm run dev
# http://localhost:3000
```

Сборка и проверка:

```bash
npm run lint
npm run build
```

## Стек

- Next.js 14 (App Router), React 18, TypeScript
- Tailwind CSS 3
- @dnd-kit/core — drag-n-drop
- zustand — стор и история
- lucide-react — иконки
