# 🖥️ Операционные системы - Веб-приложение

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)

**Проект создан совместно с DeepSeek AI в рамках создания веб-сайта**

## 📋 О проекте

Многоязычное веб-приложение для изучения операционных систем (Windows, macOS, Linux, Android) с поддержкой 4 языков, темной/светлой темы и адаптивным дизайном.

## 🎯 Цель проекта
Изучить современные технологии веб-разработки и создать полноценное приложение с нуля.


## 🗺️ Этапы разработки

### 📌 Этап 1: Настройка окружения

**Что было сделано:**
- Настройка WSL (Windows Subsystem for Linux)
- Установка Node.js, npm, Docker
- Создание React приложения с TypeScript
- Настройка структуры проекта

**Использованные технологии:** WSL, Node.js, React, TypeScript

```bash
# Команды, которые использовались
npx create-react-app operating-systems --template typescript
mkdir -p src/components src/styles src/i18n src/locales
```

### 📌 Этап 2: Настройка локализации (i18n)

**Что было сделано:**
- Установка i18next и react-i18next
- Создание файлов переводов для 4 языков:
 
    *  Русский (ru)
    *  English (en)
    *  Китайский (zh)
    *  Корейский (ko)
- Настройка детектора языка
- Сохранение выбранного языка в localStorage

**Ключевые файлы:**
- ``src/i18n/i18n.ts`` - конфигурация i18n
- ``src/locales/*/translation.json`` - файлы переводов

### 📌 Этап 3: Создание компонентов

**Что было сделано:**
- Создание компонента OperatingSystemCard для отображения ОС
- Реализация модального окна с подробной информацией
- Создание компонентов Header и Footer
- Интеграция React Bootstrap

**Структура компонентов:**
```bash
src/components/
├── Header.tsx          # Навигация и переключатель языков
├── Footer.tsx          # Копирайт и ссылки
├── OperatingSystemCard.tsx  # Карточка ОС с модальным окном
└── ThemeSwitcher.tsx   # Переключатель темы
```

### 📌 Этап 4: Дизайн и стилизация (SCSS)

**Что было сделано:**
- Создание SCSS стилей с переменными и миксинами
- Адаптивный дизайн для мобильных устройств
- Анимации и переходы
- Стили для карточек, модальных окон, футера

**Ключевые файлы:**

- ``src/styles/main.scss`` - основные стили
- ``src/styles/themes.scss`` - стили для тем

### 📌 Этап 5: Добавление модальных окон

**Что было сделано:**
- Реализация модальных окон для каждой ОС
- Отображение полного описания, истории, версии
- Список ключевых особенностей
- Кнопка "Поиск в интернете"

**Пример данных для ОС:**
```
{
  id: 'windows',
  title: 'Windows',
  description: 'Удобная ОС от Microsoft',
  longDescription: 'Полное описание...',
  history: 'История создания...',
  features: ['Gaming', 'Office', 'Enterprise'],
  version: 'Windows 11',
  color: '#0078D4'
}
```

### 📌 Этап 6: Система тем (Dark/Light)
**Что было сделано:**
- Создание ThemeContext для управления темой
- Реализация трех режимов: светлый, темный, системный
- Автоматическое определение системной темы
- Сохранение выбора в localStorage
- Адаптация всех компонентов под тему

**Особенности:**
- ☀️ Светлая тема
- 🌙 Темная тема
- 💻 Системная (автоопределение)

### 📌 Этап 7: Контейнеризация Docker

**Что было сделано:**
- Создание Dockerfile с многоступенчатой сборкой
- Настройка Nginx для раздачи статики
- Создание docker-compose.yml
- Оптимизация для production

**Ключевые файлы:**
- ``Dockerfile`` - сборка образа
- ``docker-compose.yml`` - оркестрация контейнеров
- ``nginx.conf`` - конфигурация веб-сервера

### 📌 Этап 8: Работа с Git и GitKraken
**Что было сделано:**
- Инициализация Git репозитория
- Настройка GitKraken для визуализации
- Создание осмысленных коммитов
- Структурирование истории разработки

**Основные коммиты:**
1. ``feat: initial project setup`` - инициализация
2. ``feat: add i18n configuration`` - локализация
3. ``feat: create OS components`` - компоненты
4. ``style: add SCSS styles`` - стилизация
5. ``feat: add modal windows`` - модальные окна
6. ``feat: add theme system`` - система тем
7. ``docker: add containerization`` - Docker
8. ``docs: add README`` - документация

### 📌 Этап 9: Создание иконок и изображений

**Что было сделано:**
- Создание SVG иконок для интерфейса
- Добавление логотипов ОС
- Настройка favicon

**Структура:**
```
public/
├── images/
│   ├── windows-logo.png
│   ├── macos-logo.png
│   ├── linux-logo.png
│   └── android-logo.png
└── icons/
    ├── home-icon.svg
    ├── info-icon.svg
    └── settings-icon.svg
```

## 🚀 Быстрый старт
**Локальный запуск**
```bash
# Клонировать репозиторий
git clone https://github.com/your-username/operating-systems.git
cd operating-systems

# Установить зависимости
npm install

# Запустить в режиме разработки
npm start
```
**Запуск в Docker**

```bash
# Собрать и запустить
docker-compose up -d

# Остановить
docker-compose down
```
## 🛠️ Технологический стек

|   Технология    |     Назначение    |
|-----------------|-------------------|
| React           | Фреймворк для UI  | 
| TypeScript      | Типизация кода    | 
| React Bootstrap | UI компоненты     | 
| SCSS            | Стилизация        | 
| i18next         | Локализация       | 
| Docker + Nginx  | Контейнеризация   | 
| Git + GitKraken | Контроль версий   |

## 📁 Финальная структура проекта

``` bash
operating-systems/
├── src/
│   ├── components/
│   │   ├── Header.tsx              # Навигация
│   │   ├── Footer.tsx              # Подвал
│   │   ├── ThemeSwitcher.tsx       # Переключатель темы
│   │   └── OperatingSystemCard.tsx # Карточка ОС
│   ├── context/
│   │   └── ThemeContext.tsx        # Контекст темы
│   ├── i18n/
│   │   └── i18n.ts                 # Конфигурация i18n
│   ├── locales/
│   │   ├── en/translation.json     # Английский
│   │   ├── ru/translation.json     # Русский
│   │   ├── zh/translation.json     # Китайский
│   │   └── ko/translation.json     # Корейский
│   ├── styles/
│   │   ├── main.scss               # Основные стили
│   │   └── themes.scss             # Темы
│   ├── App.tsx                     # Главный компонент
│   └── index.tsx                   # Точка входа
├── public/
│   ├── images/                     # Логотипы ОС
│   └── icons/                      # Иконки
├── Dockerfile                      # Docker образ
├── docker-compose.yml              # Docker оркестрация
├── nginx.conf                      # Nginx конфиг
├── package.json                    # Зависимости
└── README.md                       # Документация
```

## 🎯 Реализованные функции

### ✅ Многоязычность (4 языка)
- Русский, English, 中文, 한국어
- Автоматическое определение языка
- Сохранение выбора пользователя

### ✅ Система тем (3 режима)
- ☀️ Светлая тема
- 🌙 Темная тема
- 💻 Системная (автоопределение)

### ✅ Адаптивный дизайн
- Десктопная версия
- Мобильная версия

### ✅ Интерактивность
- Карточки ОС с анимацией
- Модальные окна с подробной информацией
- Кнопка "Поиск в интернете"

### ✅ Контейнеризация
- Docker образ для production
- Nginx веб-сервер
- Простой запуск одной командой

## 🐳 Docker команды

```bash
# Сборка образа
docker build -t operating-systems .

# Запуск контейнера
docker run -p 80:80 operating-systems

# Или через docker-compose
docker-compose up -d

# Просмотр логов
docker-compose logs -f

# Остановка
docker-compose down
```

## 🔄 Git Flow (используемый в проекте)
```
main
  └── feature/initial-setup
  └── feature/i18n-configuration
  └── feature/os-components
  └── feature/modal-windows
  └── feature/theme-system
  └── feature/docker-setup
```

## 🙏 Благодарности
- **DeepSeek AI** - помощь в написании кода и объяснении технологий
- **React Community** - за документацию и поддержку
- **Open Source** - за доступные библиотеки и инструменты

## 📞 Контакты
- **GitHub:** https://github.com/Codename-Nik
- **GitVerse:** https://gitverse.ru/Codename-Nik

## 📄 Лицензия
**MIT License** - свободно используйте в любых целях.