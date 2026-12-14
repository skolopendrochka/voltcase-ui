# VOLTCASE UI

Учебная библиотека компонентов для лендинга в эстетике открытия кейсов. Предметы, названия и цены вымышленные: библиотека не связана с Valve или Steam и не принимает оплату.

## Что внутри

Семь компонентов разных типов:

- простые: `Button`, `Input`, `Switch`
- сложные: `Accordion`, `CaseReel`
- составные: `CaseCard`, `NavMenu`

У каждого компонента есть пропсы и истории в Storybook. Цветовая схема переключается классом `vc-theme` / `vc-theme-light`, размер контролов — атрибутом `data-density` (`compact`, `regular`, `comfortable`). В Storybook оба переключателя вынесены на панель инструментов.

## Запуск

```bash
npm install
npm run storybook
```

Storybook откроется на `http://localhost:6006`.

Сборка библиотеки и статической документации:

```bash
npm run build
npm run build-storybook
```

Готовый пакет лежит в `dist`, документация — в `storybook-static`.

## Подключение

Пакет публикуется как npm-зависимость `voltcase-ui`. Стили подключаются отдельно:

```tsx
import { Button, CaseReel } from 'voltcase-ui'
import 'voltcase-ui/style.css'
```

Корневой элемент приложения нужно обернуть в `className="vc-theme"`.

Лендинг подключает этот репозиторий как npm-зависимость:

```json
"voltcase-ui": "github:skolopendrochka/voltcase-ui"
```

В репозитории уже лежит собранная папка `dist`, поэтому установка не требует отдельной сборки. После изменений в компонентах запустите `npm run build` и закоммитьте `dist`.

## Ссылки

- Репозиторий: https://github.com/skolopendrochka/voltcase-ui
- Storybook: https://skolopendrochka.github.io/voltcase-ui/
- Лендинг: https://skolopendrochka.github.io/voltcase-landing/

Storybook собирается командой из `vercel.json`: `npm run build-storybook`, результат в `storybook-static`. Сейчас документация опубликована на GitHub Pages. Тот же репозиторий можно подключить к Vercel без изменений в `vercel.json`.
