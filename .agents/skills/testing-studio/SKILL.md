---
name: testing-studio
description: Test the studio/ Next.js MVP editor (drag-n-drop, viewport, persistence). Use when verifying UI changes in studio/.
---

# Testing the studio/ editor

The `studio/` directory is a standalone Next.js 14 + TypeScript + Tailwind app
that lives alongside (and is independent from) the existing Vue/Frappe code in
`frontend/` and `builder/`. Do NOT modify Vue/Frappe code when working on it.

## Run it

```bash
cd studio
npm install
npm run dev   # http://localhost:3000
npm run lint  # must pass
npm run build # must pass
```

Routes:
- `/` — landing
- `/editor` — main editor
- `/preview` — preview without editor chrome (reads from the same store)

## State / persistence

State is in a Zustand store at `studio/lib/store.ts` with `persist` middleware.
It's saved to `localStorage` under the key **`studio-editor`**. To get the
starter hero template again, clear that key (or use the "Сброс" button in the
toolbar) before testing.

## Drag-and-drop gotcha

`studio/components/editor/EditorShell.tsx` uses `pointerWithin` collision
detection. The between-block drop indicators in
`studio/components/editor/Canvas.tsx` are only **4px tall** (`h-1`), so a mouse
drag from the palette will frequently miss them — the pointer has to be exactly
inside that thin strip. Empty-container drop zones are **64px tall** (`h-16`)
and are reliably hittable.

When scripting drag-from-palette tests:
- Prefer dropping into an empty Container, Section, or Columns block (64px
  target), not between root-level blocks.
- Or use the click-to-add path (palette items are clickable too) when you just
  need to add a block.
- If you do need to test the between-block hitbox, this is a known UX issue
  worth flagging — expanding the hitbox or switching to `closestCenter` /
  `rectIntersection` would fix it.

## Undo / Redo

Keyboard: `Ctrl+Z` undo, `Ctrl+Shift+Z` or `Ctrl+Y` redo (see
`EditorShell.tsx`). History limit is 50 steps.

Known caveat: text edits create a history entry per keystroke, so Ctrl+Z
reverts one character at a time. When testing, expect to press Ctrl+Z many
times to fully unwind a single textarea edit. Debouncing this is a TODO.

## Viewport switching

Toolbar buttons set viewport to `desktop` (1280px), `tablet` (768px), or
`mobile` (375px). The `columns` block auto-collapses to a single column on
mobile (see `BlockRenderer.tsx`). Same logic also drives `/preview`.

## Common smoke flow (5 minutes)

1. Open `/editor` — expect dark hero with "Создавайте сайты без кода".
2. Click `Heading` in the left palette — a new "Заголовок" should appear and
   auto-select; right panel switches to heading fields.
3. Click `Container` in the palette — empty container appears. Drag
   `Button` from the palette onto its "Перетащите блок сюда" zone —
   "Кнопка" appears inside.
4. Click `Mobile` viewport — canvas shrinks to 375px; any `columns` block
   collapses to 1 column.
5. Click "Превью" — `/preview` renders the same tree without editor chrome.
6. Refresh `/editor` — state survives via localStorage.

## Devin secrets needed

None for local testing of `studio/`. Everything runs against `localhost:3000`
and persists to localStorage.
