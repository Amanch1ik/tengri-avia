<div align="center">

# Tengri Avia

[![Live Demo](https://img.shields.io/badge/Live_Demo-открыть_сайт-2563EB?style=for-the-badge)](https://amanch1ik.github.io/tengri-avia/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/ru/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/ru/docs/Web/CSS)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/ru/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/Лицензия-MIT-green?style=for-the-badge)](LICENSE)

Сайт национальной авиакомпании «Tengri Avia» — современный многостраничный веб-интерфейс с поиском рейсов, бронированием билетов и личным кабинетом пассажира.

**Курсовая работа по дисциплине «Web-технологии»**  
Молдожанов Эржан · группа ПИН-2-24  
КГТУ им. И. Раззакова · кафедра «Прикладная информатика» · 2026

</div>

---

## Скриншоты

| Главная страница | Поиск рейсов |
|:---:|:---:|
| ![Главная](site/screenshots/01_index.png) | ![Поиск рейсов](site/screenshots/02_flights.png) |

| Парк самолётов | Личный кабинет |
|:---:|:---:|
| ![Парк](site/screenshots/03_fleet.png) | ![Кабинет](site/screenshots/07_cabinet.png) |

| Бронирование | Авторизация |
|:---:|:---:|
| ![Бронирование](site/screenshots/04_booking.png) | ![Вход](site/screenshots/05_login.png) |

---

## Возможности

| Раздел | Описание |
|--------|----------|
| **Hero и поиск** | Полноэкранная hero-секция с фотографией крыла, плывущими SVG-облаками и формой поиска рейсов поверх фона |
| **Популярные направления** | Восемь карточек: Ош, Иссык-Куль, Сеул, Лондон, Стамбул, Дубай, Пекин, Бангкок |
| **Поиск рейсов** | Список рейсов с тремя классами обслуживания и фильтрами по классу, времени, цене (без перезагрузки) |
| **Парк самолётов** | Карточки моделей Boeing 737 MAX 8, Airbus A320neo, Embraer 190 с техническими характеристиками |
| **Маршрутная сеть** | Полный список направлений с длительностью полёта и минимальной ценой |
| **Бронирование** | Многошаговая форма: данные пассажира, выбор класса, оплата, мини-сводка по рейсу |
| **Авторизация** | Вход и регистрация через Bootstrap Tabs, валидация паролей, показ/скрытие пароля |
| **Личный кабинет** | Дашборд с накопленными милями программы «Tengri Miles», статусом Silver/Gold/Platinum, прогрессом, билетами |
| **Адаптивность** | Корректное отображение от 375 px (iPhone SE) до 1920 px (Full HD) |
| **Кроссбраузерность** | Chrome, Firefox, Edge — идентичное поведение |

---

## Структура сайта

| Файл | Раздел | Ключевой контент |
|------|--------|------------------|
| `index.html` | Главная | Hero, поиск, направления, преимущества, отзывы |
| `flights.html` | Поиск рейсов | Форма поиска, список рейсов, фильтры |
| `fleet.html` | Наш парк | Модели самолётов, маршрутная сеть, команда |
| `booking.html` | Бронирование | Форма пассажиров, выбор класса, оплата |
| `login.html` | Вход | Авторизация (Bootstrap Tabs) |
| `register.html` | Регистрация | Форма регистрации, согласия |
| `cabinet.html` | Кабинет | Дашборд, билеты, Tengri Miles, профиль |

---

## Быстрый старт

### Способ 1 — двойной клик (рекомендуется)

Запусти **`run.bat`** двойным кликом — скрипт поднимет локальный HTTP-сервер на свободном порту и откроет сайт в браузере.

> Требуется установленный **[Python 3.7+](https://www.python.org/downloads/)** (галочка «Add Python to PATH» при установке).

### Способ 2 — командная строка

```bash
git clone https://github.com/Amanch1ik/tengri-avia.git
cd tengri-avia
py run.py
```

### Способ 3 — открыть в браузере без сервера

Открой `site/index.html` двойным кликом. Большинство функций работает напрямую, но для корректной работы относительных путей и `fetch` лучше запускать через HTTP-сервер (способ 1 или 2).

### Способ 4 — Live Server в VS Code

```
1. Установи VS Code + расширение «Live Server»
2. Открой папку проекта в VS Code
3. ПКМ по site/index.html → Open with Live Server
```

---

## Структура проекта

```
tengri-avia/
├── site/
│   ├── index.html              Главная (Hero, поиск, направления)
│   ├── flights.html            Поиск рейсов
│   ├── fleet.html              Парк самолётов и маршрутная сеть
│   ├── booking.html            Многошаговая форма бронирования
│   ├── login.html              Авторизация
│   ├── register.html           Регистрация
│   ├── cabinet.html            Личный кабинет
│   ├── css/
│   │   └── styles.css          Все стили (~1400 строк)
│   ├── js/
│   │   └── app.js              Интерактивность (~300 строк)
│   └── screenshots/            Снимки страниц для README
├── run.py                      Локальный HTTP-сервер на чистом Python
├── run.bat                     Запуск под Windows одним кликом
└── README.md
```

---

## Технологии

- **HTML5** — семантическая разметка (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- **CSS3** — CSS-переменные, Flexbox, Grid, Media Queries, анимации `@keyframes`, `backdrop-filter`
- **Bootstrap 5.3** — сетка 12 колонок, Navbar, Card, Form, Tabs, Breadcrumb, утилиты
- **Bootstrap Icons 1.11** — более 50 иконок (`bi-airplane-fill`, `bi-geo-alt`, `bi-suitcase` и др.)
- **Material Symbols** — встроенные SVG для облаков и силуэтов самолётов в hero
- **Google Fonts** — Playfair Display (заголовки), Manrope (текст), Inter (UI)
- **JavaScript ES6+** — `querySelector`, `addEventListener`, `IntersectionObserver`, валидация, фильтры
- **Python (только запуск)** — встроенный `http.server` для локального предпросмотра

---

## Дизайн-система

| Переменная | Цвет | Использование |
|------------|------|---------------|
| `--color-night` | `#0A1F44` | Тёмно-синий — navbar, заголовки, фон тёмных секций |
| `--color-sky-dark` | `#0B5FA8` | Синий «глубокого неба» — кнопки CTA |
| `--color-sky` | `#1E90FF` | Голубой «дневного неба» — градиенты, ссылки |
| `--color-primary` | `#E63946` | Красный по флагу КР — основные кнопки, цена |
| `--color-sun` | `#FFD100` | Солнечно-жёлтый — звёзды, отметки «№1» |
| `--color-bg` | `#F4F6FA` | Светло-серый — фон страниц |

**Адаптивные точки Bootstrap 5:** `xs < 576px`, `sm 576–767px`, `md 768–991px`, `lg 992–1199px`, `xl ≥ 1200px`.

---

## Автор

**Молдожанов Эржан**  
Студент группы ПИН-2-24  
КГТУ им. И. Раззакова, Бишкек · 2026

**Научный руководитель:** Шеримбекова Эльмира Бахтыбековна  
ст. преподаватель кафедры «Прикладная информатика»

---

## Лицензия

Проект разработан в учебных целях. Свободно используйте для образования.
