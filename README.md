<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" />
</p>

<h1 align="center">
  <img src="https://img.shields.io/badge/%D0%A2%D0%BE%D1%87%D0%BA%D0%B0-4.0-6C5CE7?style=flat-square&labelColor=6C5CE7&color=6C5CE7" alt="Точка 4.0" />
</h1>

<p align="center">
  <strong>Точка 4.0</strong> — социальная супер-аппликация нового поколения с системой репутации <strong>Kodex 3.0</strong>.<br/>
  9 сервисов в одном приложении. Мобильный и десктопный интерфейс. Реальный фуллстек.
</p>

---

## ✨ Ключевые возможности

### 🌐 9 сервисов в одном приложении

| Сервис | Описание |
|--------|----------|
| 📰 **Лента** | Публикации, сторис, реакции, комментарии, геотеги |
| 🎬 **Клипы** | Короткие видео, дуэли, ремиксы, музыкальные треки |
| 🎥 **Видео** | YouTube-подобный сервис с каналами, плейлистами, подписками |
| 💬 **Мессенджер** | Личные и групповые чаты, видеосообщения (кружки) |
| 🏠 **Комнаты** | Аудио-комнаты для живого общения |
| 💼 **Бизнес** | Вакансии, наставничество, волонтёрство, QR-профили |
| 🗺️ **Карта** | Интерактивная карта с маячками и геолокацией |
| 🎵 **Аудио** | Музыкальный плеер, плейлисты, подкасты |
| 🛒 **Магазин** | Маркетплейс с товарами, отзывами, рейтингами |

### 🏆 Kodex 3.0 — Система репутации

5 уровней прогрессии, отслеживающих активность пользователя:

| Уровень | Название | Описание |
|---------|----------|----------|
| 1 | 🌱 Новичок | Начальный уровень для новых пользователей |
| 2 | 🔥 Активист | За регулярную активность и вовлечённость |
| 3 | ⚡ Мастер | За высокий вклад в сообщество |
| 4 | 🌟 Эксперт | За экспертность и наставничество |
| 5 | 👑 Легенда | За выдающийся вклад и лидерство |

### 🔐 Авторизация и безопасность

- 📱 Вход по номеру телефона (+7) с SMS-кодом
- 👤 Создание профиля: никнейм, имя, аватар, дата рождения
- 🔗 Привязка ЕСИА (Госуслуги)
- 🛡️ Возрастные ограничения (14-17 лет — родительский контроль)
- 👨‍👩‍👧 Родительский контроль для несовершеннолетних

### 💻 Десктопная версия

- Discord-подобная боковая панель (240px / 72px свёрнутая)
- Адаптивный интерфейс: мобильный → планшет → десктоп
- Правая панель с уведомлениями и профилем
- Горячие клавиши (Ctrl+K поиск, Ctrl+1-7 навигация)

---

## 🛠 Технологический стек

| Категория | Технология |
|-----------|------------|
| **Фреймворк** | Next.js 16 (App Router) |
| **Язык** | TypeScript 5 |
| **Стилизация** | Tailwind CSS 4 + shadcn/ui |
| **Состояние** | Zustand + TanStack Query |
| **База данных** | SQLite через Prisma ORM |
| **API** | Next.js API Routes (REST) |
| **Анимации** | Framer Motion |
| **Иконки** | Lucide React |
| **Карта** | React Leaflet |
| **Тема** | next-themes (тёмная/светлая) |
| **AI** | z-ai-web-dev-sdk (LLM, VLM, TTS, ASR) |

---

## 📁 Структура проекта

```
src/
├── app/
│   ├── api/              # REST API маршруты
│   │   ├── users/        # Пользователи (CRUD)
│   │   ├── posts/        # Публикации (CRUD + лайки)
│   │   ├── clips/        # Клипы (CRUD)
│   │   ├── chats/        # Чаты и сообщения
│   │   ├── messages/     # Сообщения
│   │   ├── products/     # Товары магазина
│   │   ├── stories/      # Сторис
│   │   ├── likes/        # Лайки и реакции
│   │   ├── comments/     # Комментарии
│   │   ├── follows/      # Подписки
│   │   ├── notifications/# Уведомления
│   │   ├── stats/        # Статистика
│   │   └── ai-chat/      # AI-ассистент
│   ├── page.tsx          # Главная страница
│   ├── layout.tsx        # Корневой layout
│   └── globals.css       # Глобальные стили Tochka
│
├── components/
│   ├── ui/               # shadcn/ui компоненты
│   └── tochka/           # Компоненты приложения (60+)
│       ├── auth-screen.tsx
│       ├── home-feed.tsx
│       ├── messages-screen.tsx
│       ├── video-home.tsx
│       ├── desktop-sidebar.tsx
│       ├── map-screen.tsx
│       ├── shop-screen.tsx
│       ├── audio-full-player.tsx
│       ├── kodex-screen.tsx
│       └── ...
│
├── stores/
│   └── app-store.ts      # Zustand глобальное состояние
│
├── hooks/
│   ├── use-keyboard-shortcuts.ts
│   └── use-api.ts        # Хуки для API запросов
│
├── lib/
│   ├── mock-data.ts      # Моковые данные
│   ├── db.ts             # Prisma клиент
│   └── utils.ts          # Утилиты
│
└── prisma/
    └── schema.prisma     # Схема базы данных (12 моделей)
```

---

## 🗄️ Модели базы данных

```
User ─┬── Post ──── Like, Comment
      ├── Clip
      ├── Story
      ├── Message ── Chat ── ChatMember
      ├── Product
      ├── Notification
      └── Follow (followers/following)
```

**12 моделей Prisma:** User, Post, Clip, Story, Chat, ChatMember, Message, Like, Comment, Product, Follow, Notification

---

## 🚀 Быстрый старт

### Установка

```bash
# Клонировать репозиторий
git clone https://github.com/Sitymax230/Tochka-4.0.git
cd Tochka-4.0

# Установить зависимости
bun install

# Настроить базу данных
bun run db:push

# Запустить в режиме разработки
bun run dev
```

### Переменные окружения

Создайте файл `.env` в корне проекта:

```env
DATABASE_URL="file:./dev.db"
```

### Доступные команды

| Команда | Описание |
|---------|----------|
| `bun run dev` | Запуск dev-сервера на порту 3000 |
| `bun run build` | Сборка для продакшена |
| `bun run lint` | Проверка кода ESLint |
| `bun run db:push` | Применить схему к БД |
| `bun run db:generate` | Генерация Prisma клиента |
| `bun run db:migrate` | Миграции БД |
| `bun run db:seed` | Заполнение тестовыми данными |

---

## 📱 Скриншоты

<details>
<summary>🖥️ Показать скриншоты</summary>

### Мобильная версия
- Авторизация по телефону с SMS-кодом
- Главная лента со сторис и публикациями
- Клипы с вертикальной прокруткой
- Мессенджер с видеосообщениями
- Аудио-плеер с мини и полноэкранным режимом
- Карта с маячками пользователей

### Десктопная версия
- Боковая панель навигации (Discord-стиль)
- YouTube-подобный видео-сервис
- Многооконный интерфейс с правой панелью
- Горячие клавиши для навигации

</details>

---

## 🧩 Компоненты (60+)

<details>
<summary>📋 Полный список компонентов</summary>

**Авторизация и профиль**
- `auth-screen` — Экран авторизации (телефон → код → профиль)
- `profile-screen` — Профиль пользователя
- `user-profile-view` — Просмотр чужого профиля
- `qr-profile-screen` — QR-код профиля
- `parental-control` — Родительский контроль
- `onboarding-screen` — Онбординг

**Лента и контент**
- `home-feed` — Главная лента
- `post-card` — Карточка публикации
- `post-detail` — Детальный просмотр поста
- `create-content` — Создание контента
- `stories-row` — Сторис
- `story-viewer` — Просмотр сторис
- `poll-widget` — Опросы

**Видео и клипы**
- `video-home` — Видео-сервис
- `video-player` — Видеоплеер
- `video-card` — Карточка видео
- `video-upload` — Загрузка видео
- `clip-card` — Карточка клипа
- `playlist-view` — Плейлист
- `duels-section` — Дуэли

**Аудио**
- `audio-card` — Карточка аудио
- `audio-full-player` — Полноэкранный плеер
- `audio-mini-player` — Мини-плеер

**Мессенджер**
- `messages-screen` — Экран сообщений
- `rooms-screen` — Аудио-комнаты

**Навигация и интерфейс**
- `bottom-tab-bar` — Нижняя навигация (мобильная)
- `desktop-sidebar` — Боковая панель (десктоп)
- `desktop-header` — Шапка (десктоп)
- `desktop-right-panel` — Правая панель (десктоп)
- `side-menu` — Боковое меню
- `app-header` — Шапка приложения

**Экраны сервисов**
- `shop-screen` — Магазин
- `map-screen` — Карта
- `business-screen` — Бизнес
- `beacon-screen` — Маячки
- `wallet-screen` — Кошелёк
- `game-center` — Игровой центр
- `communities-screen` — Сообщества
- `events-screen` — События
- `trending-screen` — Тренды
- `discover-screen` — Обзор
- `search-screen` — Поиск
- `district-feed-screen` — Районная лента

**Социальные функции**
- `friends-screen` — Друзья
- `subscriptions-screen` — Подписки
- `user-subscriptions` — Управление подписками
- `notifications-screen` — Уведомления
- `achievements-screen` — Достижения
- `daily-checkin-screen` — Ежедневная награда
- `mood-status` — Настроение

**Специальные**
- `kodex-screen` — Система репутации Kodex 3.0
- `kodex-badge` — Бейдж уровня
- `ai-assistant` — AI-ассистент
- `creative-studio` — Креативная студия
- `mentorship-screen` — Наставничество
- `volunteer-screen` — Волонтёрство
- `settings-screen` — Настройки
- `bookmarks-screen` — Закладки
- `network-status` — Статус сети
- `weather-widget` — Виджет погоды
- `quick-actions` — Быстрые действия
- `skeleton-loaders` — Скелетон-загрузчики

</details>

---

## 🤝 Вклад в проект

1. Форкните репозиторий
2. Создайте ветку: `git checkout -b feature/amazing-feature`
3. Коммитьте: `git commit -m 'Add amazing feature'`
4. Пушьте: `git push origin feature/amazing-feature`
5. Откройте Pull Request

---

## 📄 Лицензия

Этот проект распространяется под лицензией MIT. Подробности в файле [LICENSE](LICENSE).

---

<p align="center">
  Сделано с 💜 командой <strong>Точка 4.0</strong>
</p>
