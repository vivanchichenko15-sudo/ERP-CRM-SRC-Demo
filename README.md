# Robotics ERP - Система управления закупками и производством роботов

## 🎯 О проекте

Robotics ERP - это система для управления закупками комплектующих и отслеживания производства роботов. Система решает проблемы дублирования данных, ручного ввода и отсутствия единого пространства для отслеживания заказов.

### Основные возможности

- ✅ Импорт спецификаций из PLM NX (Excel)
- ✅ Управление проектами и узлами роботов
- ✅ Отслеживание заказов на закупку
- ✅ Визуализация сроков (Гант)
- ✅ Автоматическое обнаружение дефектов данных
- ✅ Уведомления о просроченных заказах
- ✅ Сравнение ревизий спецификаций

## 📚 Документация

### Основное
- [Схема базы данных](docs/DATABASE_SCHEMA.md)
- [Гайд по безопасности PostgreSQL](docs/POSTGRESQL_SECURITY_GUIDE.md)
- [План разработки MVP](docs/MVP_PLAN.md)
- [Переработка проекта](docs/PROJECT_REFACTORING.md)

### Инструкции для пользователей
- [Инструкция по развертыванию на Windows](docs/WINDOWS_SETUP_GUIDE.md)
- [Смена пароля администратора](docs/PASSWORD_CHANGE_GUIDE.md)
- [Вводная инструкция по Swagger](docs/SWAGGER_GUIDE.md)

### Безопасность
- [Политика безопасности](docs/SECURITY_POLICY.md)
- [Управление паролями](docs/PASSWORD_MANAGEMENT.md)

### Администрирование
- [Руководство по админ-панели](docs/ADMIN_PANEL_GUIDE.md)

## 🚀 Быстрый старт

### Требования

- Node.js 20+
- PostgreSQL 18.7
- npm или yarn

### Установка

```bash
# Клонировать репозиторий
git clone <repository-url>
cd robotics-erp

# Установить зависимости backend
cd backend
npm install

# Настроить базу данных
cp .env.example .env
# Отредактировать .env (указать DATABASE_URL)

# Создать базу данных и применить миграции
npx prisma migrate dev

# Запустить backend
npm run start:dev

# В другом терминале - установить зависимости frontend
cd ../frontend
npm install

# Запустить frontend
npm run dev
```

### Доступ

- Frontend: http://localhost:3000
- Backend API: http://localhost:4000
- Prisma Studio: http://localhost:5555

## 🏗️ Архитектура

```
robotics-erp/
├── backend/          # NestJS API
├── frontend/         # React приложение
├── prisma/           # Схема БД
├── docs/             # Документация
└── scripts/          # Скрипты
```

## 📊 Технологический стек

**Backend:**
- NestJS + TypeScript
- PostgreSQL + Prisma
- Google OAuth 2.0
- JWT аутентификация

**Frontend:**
- React 18 + TypeScript
- Tailwind CSS
- TanStack Query
- Zustand
- Recharts

## 🔒 Безопасность

См. [Гайд по безопасности PostgreSQL](docs/POSTGRESQL_SECURITY_GUIDE.md)

## 📝 Лицензия

Proprietary - Robotics Company
