# 🚀 Инструкция по развертыванию Robotics ERP на Windows

**Обновлено: Упрощенная аутентификация (email/password вместо Google OAuth)**

---

## 📋 Что вам понадобится

### Обязательное ПО:

1. **Node.js** (версия 22 LTS) ✅ Установлено
2. **PostgreSQL** (версия 17) ✅ Установлено
3. **Git** ✅ Установлено
4. **GitHub Desktop** ✅ Установлено
5. **VS Code** ✅ Установлено

---

## ✅ ШАГ 1: Проверка установки

### Проверьте Node.js

Откройте **Node.js Command Prompt**:

```cmd
node --version
# Должно показать: v22.x.x

npm --version
# Должно показать: 10.x.x
```

### Проверьте PostgreSQL

Откройте **Node.js Command Prompt**:

```cmd
psql --version
# Должно показать: psql (PostgreSQL) 17.x
```

---

## 🗄️ ШАГ 2: Настройка базы данных

### Откройте pgAdmin

1. Нажмите **Пуск**
2. Найдите **pgAdmin 4**
3. Запустите
4. Введите мастер-пароль (который задали при первом запуске)

### Подключитесь к серверу

1. Слева раскройте **Servers** → **PostgreSQL 17**
2. Введите пароль `postgres` (который задали при установке PostgreSQL)
3. Поставьте галочку **Save password**
4. Нажмите **OK**

### Создайте пользователя `robot_erp`

1. Правой кнопкой на **Login/Group Roles** → **Create** → **Login/Group Role**

**Вкладка General:**
- **Name:** `robot_erp`

**Вкладка Definition:**
- **Password:** `robot_erp_password` (придумайте пароль)
- **ЗАПИШИТЕ ЭТОТ ПАРОЛЬ!**

**Вкладка Privileges:**
- Включите: **Can login?** ✅
- Включите: **Superuser?** ✅

Нажмите **Save**

### Создайте базу данных `robot_erp_db`

1. Правой кнопкой на **Databases** → **Create** → **Database**

**Вкладка General:**
- **Database:** `robot_erp_db`
- **Owner:** `robot_erp` (выберите из списка)

Нажмите **Save**

---

## 📂 ШАГ 3: Откройте проект в VS Code

1. Откройте **VS Code**
2. **File** → **Open Folder**
3. Выберите: `C:\Users\User\Documents\GitHub\ERP-CRM-SRC-Demo`
4. Нажмите **Выбор папки**

---

## 🔧 ШАГ 4: Настройте файлы .env

### Создайте .env для backend

1. В VS Code слева откройте папку **backend**
2. Найдите файл `.env.example`
3. **Правой кнопкой** → **Copy**
4. **Правой кнопкой** на папке backend → **Paste**
5. Переименуйте скопированный файл из `.env.example copy` в `.env`

### Отредактируйте backend/.env

Откройте файл `.env` и измените:

```env
# Database - ЗАМЕНИТЕ НА ВАШ ПАРОЛЬ
DATABASE_URL="postgresql://robot_erp:robot_erp_password@localhost:5432/robot_erp_db"

# JWT Secret - ПРИДУМАЙТЕ ЛЮБОЙ СЛОЖНЫЙ КЛЮЧ (минимум 32 символа)
JWT_SECRET="my-super-secret-jwt-key-for-robotics-erp-2026-abcdef123456"

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

**Важно:** Замените `robot_erp_password` на пароль, который вы задали для пользователя `robot_erp` в pgAdmin.

### Создайте .env для frontend

1. В VS Code откройте папку **frontend**
2. **Правой кнопкой** на папке frontend → **New File**
3. Назовите файл: `.env` (с точкой в начале)
4. Добавьте содержимое:

```env
VITE_API_URL=http://localhost:4000
```

---

## 📦 ШАГ 5: Установите зависимости

### Откройте терминал в VS Code

1. **Terminal** → **New Terminal** (или Ctrl+`)
2. Убедитесь, что терминал открыт в папке проекта

### Установите backend зависимости

```cmd
cd backend
npm install
```

Дождитесь завершения (5-10 минут).

### Установите frontend зависимости

Откройте **еще один терминал**: **Terminal** → **New Terminal**

```cmd
cd frontend
npm install
```

---

## 🗃️ ШАГ 6: Инициализируйте базу данных

**В терминале backend выполните:**

```cmd
cd backend

# Сгенерируйте Prisma клиент
npx prisma generate

# Создайте таблицы в базе данных
npx prisma migrate dev --name init
```

Если спросит "Create a migration?" — нажмите **Enter** (Yes).

### Проверьте базу данных

1. Откройте **pgAdmin**
2. Раскройте: **Servers** → **PostgreSQL 17** → **Databases** → **robot_erp_db** → **Tables**
3. Вы должны увидеть таблицы:
   - users
   - projects
   - revisions
   - nodes
   - items
   - suppliers
   - waves
   - purchase_orders
   - quotations
   - и другие...

---

## 🏃 ШАГ 7: Запустите приложение

### Запустите backend

**В первом терминале:**

```cmd
cd backend
npm run start:dev
```

Должны увидеть:
```
🚀 Application is running on: http://localhost:4000
📚 Swagger documentation: http://localhost:4000/api/docs
```

### Запустите frontend

**В НОВОМ терминале:**

```cmd
cd frontend
npm run dev
```

Должны увидеть:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
```

---

## 🔐 ШАГ 8: Первый вход

### Откройте браузер

1. Перейдите: **http://localhost:3000**
2. Вы должны увидеть страницу входа

### Зарегистрируйтесь

1. Нажмите **"Нет аккаунта? Зарегистрироваться"**
2. Заполните форму:
   - Имя: Ваше имя
   - Фамилия: Ваша фамилия
   - Email: ваш-email@example.com
   - Пароль: придумайте пароль (минимум 6 символов)
3. Нажмите **"Зарегистрироваться"**
4. Вы увидите сообщение: "Пользователь зарегистрирован. Ожидайте подтверждения администратором."

### Подтвердите пользователя (временно через БД)

**Через pgAdmin:**

1. Откройте pgAdmin
2. Раскройте **robot_erp_db** → **Schemas** → **public** → **Tables**
3. Правой кнопкой на **users** → **View/Edit Data** → **All Rows**
4. Найдите вашего пользователя
5. Измените колонку `is_approved` с `false` на `true`
6. Сохраните изменения (Ctrl+S или кнопка Save)

**Или через SQL (Query Tool):**

```sql
UPDATE users SET is_approved = true WHERE email = 'ваш-email@example.com';
```

### Войдите в систему

1. Вернитесь на страницу входа: **http://localhost:3000**
2. Введите email и пароль
3. Нажмите **"Войти"**
4. Вы должны попасть в систему! ✅

---

## 📊 ШАГ 9: Проверка работы

### Проверьте Swagger API

1. Откройте: **http://localhost:4000/api/docs**
2. Вы должны увидеть документацию API
3. Попробуйте выполнить запрос:
   - Нажмите на **POST /api/auth/login**
   - Нажмите **Try it out**
   - Введите email и пароль
   - Нажмите **Execute**
   - Должен вернуться токен

### Проверьте Prisma Studio

**В терминале backend выполните:**

```cmd
npx prisma studio
```

Откроется веб-интерфейс для просмотра данных:
- **http://localhost:5555**

---

## 🔄 ШАГ 10: Синхронизация с GitHub

### Когда я обновляю код в этой среде

1. Я создаю/изменяю файлы
2. Вы нажимаете кнопку **Опубликовать на GitHub** в этой среде
3. Открываете **GitHub Desktop**
4. Нажимаете **Pull origin** (чтобы получить изменения)
5. Перезапускаете backend/frontend

### Через GitHub Desktop

1. Откройте **GitHub Desktop**
2. Выберите репозиторий **ERP-CRM-SRC-Demo**
3. Нажмите **Pull origin** (синяя кнопка сверху)
4. Если появились новые зависимости:

```cmd
cd backend
npm install

cd ..\frontend
npm install
```

5. Перезапустите backend/frontend

---

## 🛠️ Решение проблем

### Проблема 1: "npm не является командой"

**Решение:**
- Используйте **Node.js Command Prompt**, а не обычный PowerShell
- Или перезагрузите компьютер

### Проблема 2: "Ошибка подключения к базе данных"

**Решение:**
1. Проверьте пароль в `backend/.env`
2. Убедитесь, что PostgreSQL запущен:
   - Нажмите **Win + R**
   - Введите: `services.msc`
   - Найдите: **postgresql-x64-17**
   - Статус должен быть: **Выполняется**

### Проблема 3: "Port 4000 уже используется"

**Решение:**
1. Измените порт в `backend/.env`:
```env
PORT=4001
```
2. Измените порт в `frontend/vite.config.ts`:
```typescript
server: {
  port: 3001,
}
```

### Проблема 4: "Не могу войти в систему"

**Решение:**
1. Проверьте, что пользователь подтвержден:
   - Откройте pgAdmin
   - Таблица **users**
   - Колонка `is_approved` должна быть `true`

2. Проверьте email и пароль (регистр имеет значение)

### Проблема 5: "npm install занимает вечность"

**Решение:**
- Это нормально! Первая установка может занять 5-10 минут
- Если зависло - прервите (Ctrl+C) и запустите снова

---

## 📝 Ежедневная работа

### Запуск приложения

**Каждый раз, когда хотите работать:**

1. **Запустите backend:**
```cmd
cd C:\Users\User\Documents\GitHub\ERP-CRM-SRC-Demo\backend
npm run start:dev
```

2. **Запустите frontend (в новом окне Node.js Command Prompt):**
```cmd
cd C:\Users\User\Documents\GitHub\ERP-CRM-SRC-Demo\frontend
npm run dev
```

3. **Откройте браузер:** http://localhost:3000

### Остановка приложения

- В окне Node.js Command Prompt нажмите **Ctrl+C**

### Обновление кода

**Когда я обновляю код:**

1. Откройте **GitHub Desktop**
2. Нажмите **Pull origin**
3. Если появились новые зависимости:
```cmd
cd backend
npm install

cd ..\frontend
npm install
```
4. Перезапустите backend/frontend

---

## 🎯 Быстрый старт (шпаргалка)

### Первый запуск:

```cmd
# 1. Клонировать репозиторий (через GitHub Desktop)

# 2. Установить зависимости
cd backend
npm install
cd ..\frontend
npm install

# 3. Настроить .env файлы (см. ШАГ 4)

# 4. Инициализировать БД
cd ..\backend
npx prisma generate
npx prisma migrate dev --name init

# 5. Запустить
npm run start:dev  # backend
# (в новом окне) npm run dev  # frontend
```

### Ежедневный запуск:

```cmd
# Backend
cd backend
npm run start:dev

# Frontend (в новом окне)
cd frontend
npm run dev
```

---

## 📚 Полезные ссылки

- **Node.js:** https://nodejs.org/
- **PostgreSQL:** https://www.postgresql.org/download/windows/
- **Git:** https://git-scm.com/download/win
- **GitHub Desktop:** https://desktop.github.com/
- **VS Code:** https://code.visualstudio.com/
- **Prisma Docs:** https://www.prisma.io/docs
- **NestJS Docs:** https://docs.nestjs.com
- **React Docs:** https://react.dev

---

## 🆘 Нужна помощь?

Если что-то не работает:

1. Проверьте, что все шаги выполнены по порядку
2. Перезагрузите компьютер
3. Проверьте логи в консоли Node.js Command Prompt
4. Напишите мне в чат с описанием проблемы и скриншотом ошибки

---

**Удачи в разработке! 🚀**
