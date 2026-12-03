# Инструкции мастерской — Bambu Lab и Falcon 2 Pro

Статический mobile-first сайт с пошаговыми фото-инструкциями для 3D-принтеров **Bambu Lab** и лазерного станка **Falcon 2 Pro**. Работает офлайн как PWA, поддерживает светлую/тёмную темы и печать на A4.

## Быстрый старт

```bash
npm install
npm run dev      # локальный просмотр (с автооптимизацией фото)
npm run build    # статическая сборка в dist/
```

## Как добавлять реальные фото

1. Откройте нужный чеклист в папке `checklists/<устройство>/<инструкция>.md`.
2. Сделайте горизонтальные фото (4:3) или скриншоты программ.
3. Положите файлы в `public/photos/<устройство>/<инструкция>/` под именами `step-01.jpg`, `step-02.jpg` и т.д. (поддерживаются `.jpg`, `.jpeg`, `.png`, `.webp`).
4. Запустите `npm run optimize-photos` или `npm run build` — скрипт автоматически сгенерирует WebP-версии (`640w`, `960w`, `1280w`) и подключит `srcset` + `loading="lazy"`.

Пока фото нет, на сайте показывается аккуратная 4:3-заглушка `Нужно фото: [что снять]`.

## Как добавить новую инструкцию без правки кода

1. Создайте `.md`-файл в `src/content/guides/bambu-lab/` или `src/content/guides/falcon-2-pro/`.
2. Заполните frontmatter по образцу любой существующей инструкции (`title`, `device`, `level`, `duration`, `summary`, `requirements`, `safety`, `steps`, `commonMistakes`, `troubleshooting`).
3. Запустите `npm run checklists` — автоматически создастся папка для фото и файл-чеклист «Что снять».

## SVG-аннотации поверх фото

В каждом шаге можно указать массив `annotations` (координаты в процентах `0–100`):

```yaml
annotations:
  - type: arrow
    from: [22, 32]
    to: [34, 48]
    label: Задний упор
    color: accent   # accent | warning | danger | white
  - type: box
    x: 4
    y: 12
    w: 28
    h: 34
    label: Панель параметров
    color: warning
  - type: badge
    x: 56
    y: 52
    number: 1
    color: danger
```
