# Travel Memory ✈️

Персональный сайт-дневник путешествий: 7 поездок (2017–2020), офлайн-first, ноль внешних запросов.

## Возможности

- 7 путешествий с историями, галереями и стоповерами
- Главная: hero с анимированными счётчиками, сетка карточек, хронология по годам
- Страница поездки: `trip.html?id=vietnam-2019`, prev/next навигация, not-found состояние
- Лайтбокс на нативном `<dialog>`: стрелки ←/→, ESC, счётчик, возврат фокуса
- Тёмная/светлая тема с сохранением в localStorage и учётом `prefers-color-scheme`
- Scroll-reveal анимации на IntersectionObserver + `prefers-reduced-motion`
- Мобильное полноэкранное меню, клавиатурная навигация, ARIA

## Стек

HTML5 + CSS3 + Vanilla JS (ES6+), классические `<script defer>`, единый неймспейс `window.TM`. Без фреймворков, модулей, fetch и внешних CDN. Все изображения — локальные SVG.

## Запуск

**Способ 1 (главный):** просто откройте `index.html` двойным кликом — всё работает с `file://`.

**Способ 2:** локальный сервер:

```bash
python -m http.server 8000
# → http://localhost:8000
```

## Структура

```
travel-memory/
├── index.html            # Главная
├── trip.html             # Шаблон поездки (?id=...)
├── sitemap.xml
└── assets/
    ├── css/              # main.css (токены), components.css, animations.css
    ├── js/               # data.js (данные), utils, components, home, trip, main
    └── images/           # SVG-обложки (covers/) и галереи (gallery/)
```

## Контент

Все тексты и данные поездок редактируются в одном файле: `assets/js/data.js` (`window.TRAVEL_DATA`).

## Онлайн

GitHub Pages: https://folombas.github.io/travel-memory/
