# 🚀 Инструкция по развертыванию Robotics ERP на Windows

**Для пользователей без опыта работы с консолью и Git**

---

## 📋 Что вам понадобится

### Обязательное ПО:

1. **Node.js** (версия 20 или выше)
2. **PostgreSQL** (уже установлен - версия 18.7)
3. **Git** (для работы с репозиторием)
4. **GitHub Desktop** (GUI для Git - не требует консоли)

### Опциональное ПО:

- **VS Code** (редактор кода)
- **pgAdmin** (GUI для PostgreSQL - обычно устанавливается вместе с PostgreSQL)

---

## 📥 ШАГ 1: Установка Node.js

### 1.1 Скачайте Node.js

1. Откройте браузер
2. Перейдите на сайт: https://nodejs.org/
3. Скачайте версию **LTS** (Long Term Support) - зеленая кнопка слева
4. Запустите установщик

### 1.2 Установите Node.js

1. Запустите скачанный файл `node-v20.x.x-x64.msi`
2. Нажимайте **Next** на всех экранах
3. Оставьте все настройки по умолчанию
4. Нажмите **Install**
5. После установки нажмите **Finish**

### 1.3 Проверьте установку

**Через консоль (PowerShell):**
```powershell
# Откройте PowerShell (Пуск → PowerShell)
node --version
# Должно показать: v20.x.x

npm --version
# Должно показать: 10.x.x
```

**Без консоли:**
- Если установка прошла успешно, Node.js готов к использованию

---

## 🗄️ ШАГ 2: Настройка PostgreSQL

### 2.1 Откройте pgAdmin

1. Нажмите **Пуск**
2. Найдите **pgAdmin 4** (устанавливается вместе с PostgreSQL)
3. Запустите pgAdmin
4. При первом запуске установите пароль для pgAdmin (любой, запомните его)

### 2.2 Создайте пользователя для приложения

1. В pgAdmin слева раскройте **Servers** → **PostgreSQL 18**
2. Введите пароль, который вы задали при установке PostgreSQL
3. Правой кнопкой на **Login/Group Roles** → **Create** → **Login/Group Role**

**Вкладка General:**
- Name: `robot_erp`

**Вкладка Definition:**
- Password: `ваш_пароль_для_приложения` (придумайте сложный пароль, минимум 12 символов)
- Запишите этот пароль!

**Вкладка Privileges:**
- Включите: **Can login**, **Superuser** (для упрощения)

Нажмите **Save**

### 2.3 Создайте базу данных

1. Правой кнопкой на **Databases** → **Create** → **Database**

**Вкладка General:**
- Database: `robot_erp_db`
- Owner: `robot_erp` (выберите из списка)

Нажмите **Save**

### 2.4 Проверьте подключение

1. В pgAdmin дважды кликните на базу `robot_erp_db`
2. Должна открыться консоль SQL
3. Выполните простой запрос:
```sql
SELECT version();
```
4. Если видите версию PostgreSQL - все работает!

---

## 🐙 ШАГ 3: Установка Git и GitHub Desktop

### 3.1 Установите Git

1. Перейдите на сайт: https://git-scm.com/download/win
2. Скачайте установщик (должен начаться автоматически)
3. Запустите установщик
4. На всех экранах нажимайте **Next** (оставьте настройки по умолчанию)
5. Нажмите **Install**

### 3.2 Установите GitHub Desktop

**Это GUI для Git - не требует работы с консолью!**

1. Перейдите на сайт: https://desktop.github.com/
2. Нажмите **Download for Windows**
3. Запустите установщик
4. Войдите в свой GitHub аккаунт
5. Разрешите доступ к вашим репозиториям

---

## 📂 ШАГ 4: Клонирование репозитория

### 4.1 Через GitHub Desktop (рекомендуется)

1. Откройте **GitHub Desktop**
2. Нажмите **File** → **Clone repository**
3. Выберите вкладку **GitHub.com**
4. Найдите репозиторий: `vivanchichenko15-sudo/ERP-CRM-SRC-Demo`
5. Выберите локальную папку (например: `C:\Projects\ERP-CRM-SRC-Demo`)
6. Нажмите **Clone**

### 4.2 Через браузер (альтернатива)

1. Откройте https://github.com/vivanchichenko15-sudo/ERP-CRM-SRC-Demo
2. Нажмите зеленую кнопку **Code**
3. Нажмите **Download ZIP**
4. Распакуйте архив в удобную папку (например: `C:\Projects\ERP-CRM-SRC-Demo`)

---

## 🔧 ШАГ 5: Настройка проекта

### 5.1 Создайте файл .env для backend

**Через проводник Windows:**

1. Откройте папку `backend` в вашем проекте
2. Найдите файл `.env.example`
3. Скопируйте его и переименуйте в `.env`
4. Откройте `.env` в Блокноте или VS Code
5. Измените следующие строки:

```env
# Database - ЗАМЕНИТЕ НА ВАШИ ДАННЫЕ
DATABASE_URL="postgresql://robot_erp:ВАШ_ПАРОЛЬ@localhost:5432/robot_erp_db"

# JWT Secret - ПРИДУМАЙТЕ СЛОЖНЫЙ КЛЮЧ
JWT_SECRET="придумайте-очень-сложный-ключ-минимум-32-символа"

# Google OAuth - ПОЛУЧИТЕ В GOOGLE CLOUD CONSOLE
GOOGLE_CLIENT_ID="ваш-google-client-id"
GOOGLE_CLIENT_SECRET="ваш-google-client-secret"
GOOGLE_CALLBACK_URL="http://localhost:4000/api/auth/google/callback"
```

**Как получить Google OAuth credentials:**

1. Перейдите в Google Cloud Console: https://console.cloud.google.com/
2. Создайте новый проект (или выберите существующий)
3. Перейдите в **APIs & Services** → **Credentials**
4. Нажмите **Create Credentials** → **OAuth client ID**
5. Application type: **Web application**
6. Name: `Robotics ERP`
7. Authorized redirect URIs: `http://localhost:4000/api/auth/google/callback`
8. Нажмите **Create**
9. Скопируйте **Client ID** и **Client Secret** в `.env`

### 5.2 Создайте файл .env для frontend

1. Откройте папку `frontend` в вашем проекте
2. Создайте файл `.env` (с точкой в начале)
3. Добавьте содержимое:

```env
VITE_API_URL=http://localhost:4000
```

---

## 🚀 ШАГ 6: Установка зависимостей

### 6.1 Через PowerShell (консоль)

**Откройте PowerShell в папке проекта:**

1. Откройте папку проекта в проводнике
2. В адресной строке проводника введите: `powershell`
3. Нажмите **Enter**

**Установите зависимости backend:**

```powershell
cd backend
npm install
```

**Установите зависимости frontend:**

```powershell
cd ..\frontend
npm install
```

### 6.2 Без консоли (альтернатива)

**Используйте VS Code:**

1. Откройте папку проекта в VS Code
2. Откройте терминал: **Terminal** → **New Terminal**
3. Выполните команды выше

---

## 🗃️ ШАГ 7: Инициализация базы данных

### 7.1 Через PowerShell

**В папке backend выполните:**

```powershell
cd backend

# Сгенерируйте Prisma клиент
npx prisma generate

# Создайте таблицы в базе данных
npx prisma migrate dev --name init

# (Опционально) Заполните тестовыми данными
npm run prisma:seed
```

### 7.2 Без консоли (альтернатива)

**Используйте VS Code:**

1. Откройте папку `backend` в VS Code
2. Откройте терминал
3. Выполните команды выше

### 7.3 Проверьте базу данных

1. Откройте **pgAdmin**
2. Раскройте **Servers** → **PostgreSQL 18** → **Databases** → **robot_erp_db**
3. Раскройте **Tables**
4. Вы должны увидеть таблицы:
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

## 🏃 ШАГ 8: Запуск приложения

### 8.1 Запустите backend

**Через PowerShell:**

```powershell
cd backend
npm run start:dev
```

Вы должны увидеть:
```
🚀 Application is running on: http://localhost:4000
📚 Swagger documentation: http://localhost:4000/api/docs
```

### 8.2 Запустите frontend

**Откройте НОВОЕ окно PowerShell:**

```powershell
cd frontend
npm run dev
```

Вы должны увидеть:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

### 8.3 Откройте приложение

1. Откройте браузер
2. Перейдите по адресу: http://localhost:3000
3. Вы должны увидеть страницу входа

---

## 🔐 ШАГ 9: Первый вход

### 9.1 Войдите через Google

1. Нажмите **Войти через Google**
2. Выберите ваш Google аккаунт
3. Вы будете перенаправлены на страницу "Ожидание подтверждения"

### 9.2 Подтвердите пользователя (временно через БД)

**Через pgAdmin:**

1. Откройте pgAdmin
2. Раскройте **robot_erp_db** → **Schemas** → **public** → **Tables**
3. Правой кнопкой на **users** → **View/Edit Data** → **All Rows**
4. Найдите вашего пользователя
5. Измените колонку `is_approved` с `false` на `true`
6. Сохраните изменения (Ctrl+S или кнопка Save)

**Или через SQL:**

```sql
UPDATE users SET is_approved = true WHERE email = 'ваш-email@gmail.com';
```

### 9.3 Войдите снова

1. Обновите страницу входа
2. Войдите через Google снова
3. Теперь вы должны попасть в систему!

---

## 📊 ШАГ 10: Проверка работы

### 10.1 Проверьте Swagger API

1. Откройте: http://localhost:4000/api/docs
2. Вы должны увидеть документацию API
3. Попробуйте выполнить запрос:
   - Нажмите на **GET /api/projects**
   - Нажмите **Try it out**
   - Нажмите **Execute**
   - Должен вернуться пустой список проектов

### 10.2 Проверьте Prisma Studio

**В папке backend выполните:**

```powershell
npx prisma studio
```

Откроется веб-интерфейс для просмотра данных:
- http://localhost:5555

---

## 🔄 ШАГ 11: Синхронизация с GitHub

### 11.1 Через GitHub Desktop (рекомендуется)

**Когда вы внесли изменения:**

1. Откройте **GitHub Desktop**
2. Выберите репозиторий **ERP-CRM-SRC-Demo**
3. Слева вы увидите список измененных файлов
4. Введите описание изменений (например: "Добавил настройку БД")
5. Нажмите **Commit to main**
6. Нажмите **Push origin**

### 11.2 Когда я обновляю код в этой среде

1. Я создаю/изменяю файлы
2. Вы нажимаете кнопку **Опубликовать на GitHub** в этой среде
3. Открываете **GitHub Desktop**
4. Нажимаете **Pull origin** (чтобы получить изменения)
5. Перезапускаете backend/frontend

---

## 🛠️ Решение проблем

### Проблема 1: "npm не является внутренней или внешней командой"

**Решение:**
1. Перезагрузите компьютер (после установки Node.js)
2. Или добавьте Node.js в PATH:
   - Пуск → "Изменение системных переменных среды"
   - Переменные среды → Path → Изменить
   - Добавьте: `C:\Program Files\nodejs\`

### Проблема 2: "Ошибка подключения к базе данных"

**Решение:**
1. Проверьте, что PostgreSQL запущен:
   - Пуск → Службы → PostgreSQL 18 → должен быть "Выполняется"
2. Проверьте пароль в `.env`
3. Проверьте, что пользователь `robot_erp` создан в pgAdmin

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

### Проблема 4: "Google OAuth не работает"

**Решение:**
1. Проверьте, что в Google Cloud Console добавлен redirect URI:
   `http://localhost:4000/api/auth/google/callback`
2. Проверьте Client ID и Client Secret в `.env`
3. Убедитесь, что Google OAuth API включен в Google Cloud Console

### Проблема 5: "npm install занимает вечность"

**Решение:**
- Это нормально! Первая установка может занять 5-10 минут
- Если зависло - прервите (Ctrl+C) и запустите снова
- Попробуйте использовать другой интернет

---

## 📝 Ежедневная работа

### Запуск приложения

**Каждый раз, когда хотите работать:**

1. **Запустите backend:**
```powershell
cd C:\Projects\ERP-CRM-SRC-Demo\backend
npm run start:dev
```

2. **Запустите frontend (в новом окне PowerShell):**
```powershell
cd C:\Projects\ERP-CRM-SRC-Demo\frontend
npm run dev
```

3. **Откройте браузер:** http://localhost:3000

### Остановка приложения

- В окне PowerShell нажмите **Ctrl+C**

### Обновление кода

**Когда я обновляю код:**

1. Откройте **GitHub Desktop**
2. Нажмите **Pull origin**
3. Если появились новые зависимости:
```powershell
cd backend
npm install

cd ..\frontend
npm install
```
4. Перезапустите backend/frontend

---

## 🎯 Быстрый старт (шпаргалка)

### Первый запуск:

```powershell
# 1. Клонировать репозиторий (через GitHub Desktop)

# 2. Установить зависимости
cd backend
npm install
cd ..\frontend
npm install

# 3. Настроить .env файлы (см. ШАГ 5)

# 4. Инициализировать БД
cd ..\backend
npx prisma generate
npx prisma migrate dev --name init

# 5. Запустить
npm run start:dev  # backend
# (в новом окне) npm run dev  # frontend
```

### Ежедневный запуск:

```powershell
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
3. Проверьте логи в консоли PowerShell
4. Напишите мне в чат с описанием проблемы и скриншотом ошибки

---

**Удачи в разработке! 🚀**
