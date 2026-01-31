# Сайт "Ремонт под ключ"

Одностраничный сайт (landing page) для ремонтного бизнеса.

## Быстрый старт

### 1. Установка зависимостей

```bash
cd remont-site
npm install
```

### 2. Запуск в режиме разработки

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

## Настройка формы заявки

Для работы формы нужно настроить Formspree:

1. Зарегистрируйтесь на [formspree.io](https://formspree.io)
2. Создайте новую форму
3. Скопируйте ID формы (выглядит как `f/xyzabcde`)
4. Откройте файл `components/ContactForm.tsx`
5. Замените `YOUR_FORMSPREE_ID` на ваш ID:

```tsx
const response = await fetch('https://formspree.io/f/xzdgqqvb', {
```

Заявки будут приходить на email, указанный при регистрации в Formspree.

## Деплой на Vercel

### Вариант 1: Через GitHub (рекомендуется)

1. Создайте репозиторий на GitHub
2. Загрузите код:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/ВАШ_USERNAME/remont-site.git
git push -u origin main
```

3. Зайдите на [vercel.com](https://vercel.com)
4. Нажмите "Add New Project"
5. Выберите репозиторий из списка
6. Нажмите "Deploy"

Готово! Сайт будет доступен по адресу `remont-site.vercel.app`

### Вариант 2: Через Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

## Подключение своего домена

1. В панели Vercel откройте проект
2. Перейдите в Settings → Domains
3. Добавьте свой домен
4. Настройте DNS записи у регистратора домена

## Структура проекта

```
remont-site/
├── app/
│   ├── layout.tsx      # Основной layout с метаданными
│   ├── page.tsx        # Главная страница
│   └── globals.css     # Глобальные стили
├── components/
│   ├── Hero.tsx        # Главный блок с заголовком
│   ├── Benefits.tsx    # Преимущества
│   ├── Services.tsx    # Виды ремонта
│   ├── WorkScope.tsx   # Что входит в работу
│   ├── ContactForm.tsx # Форма заявки
│   └── Footer.tsx      # Подвал сайта
├── package.json
├── tailwind.config.ts
└── README.md
```

## Изменение контента

- **Телефон**: найдите `+79644228181` и замените во всех файлах
- **Имя**: найдите `Георгий` и замените
- **Цены**: измените в `components/Services.tsx`
- **Услуги**: измените в `components/Services.tsx` и `components/WorkScope.tsx`

## Технологии

- Next.js 14
- Tailwind CSS
- Lucide React (иконки)
- TypeScript
