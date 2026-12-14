# 🚀 Быстрый старт - Шпаргалка

## 📋 Ежедневный запуск системы

### 1. Запуск Backend

Откройте **Node.js Command Prompt** и выполните:

```cmd
cd C:\Users\vivan\Documents\GitHub\ERP-CRM-SRC-Demo\backend
npm run start:dev
```

Дождитесь сообщения:
```
🚀 Application is running on: http://localhost:4000
📚 Swagger documentation: http://localhost:4000/api/docs
```

### 2. Запуск Frontend

Откройте **НОВОЕ окно Node.js Command Prompt** и выполните:

```cmd
cd C:\Users\vivan\Documents\GitHub\ERP-CRM-SRC-Demo\frontend
npm run dev
```

Дождитесь сообщения:
```
➜  Local:   http://localhost:3000/
```

### 3. Открытие приложения

Откройте браузер: **http://localhost:3000**

**Данные для входа:**
- Email: `admin@robotics-erp.com`
- Пароль: `Admin@2026Secure!`

---

## 🔐 Смена пароля администратора

```cmd
cd C:\Users\vivan\Documents\GitHub\ERP-CRM-SRC-Demo\backend
npx ts-node scripts/reset-admin.ts
```

Новый пароль: `Admin@2026Secure!`

---

## 📚 Полезные ссылки

| Ресурс | URL |
|--------|-----|
| **Приложение** | http://localhost:3000 |
| **Swagger API** | http://localhost:4000/api/docs |
| **Backend** | http://localhost:4000 |

---

## 🛠️ Частые команды

### Backend

```cmd
# Запуск
npm run start:dev

# Остановка
Ctrl + C

# Установка зависимостей
npm install

# Сброс пароля
npx ts-node scripts/reset-admin.ts

# Проверка БД
npx ts-node scripts/check-db.ts
```

### Frontend

```cmd
# Запуск
npm run dev

# Остановка
Ctrl + C

# Установка зависимостей
npm install
```

### Git

```cmd
# Публикация изменений
# Нажмите кнопку "Опубликовать на GitHub" в среде разработки

# Получение изменений
# В GitHub Desktop: Pull origin
```

---

## 🔧 Решение проблем

### Порт 4000 занят

```cmd
# Найти процесс
netstat -ano | findstr :4000

# Завершить процесс (замените PID)
taskkill /PID <номер> /F
```

### Ошибки компиляции

```cmd
# Переустановить зависимости
cd backend
rm -rf node_modules
npm install
```

### Backend не запускается

1. Проверьте, что PostgreSQL запущен
2. Проверьте файл `backend/.env`
3. Проверьте логи в консоли

---

## 📖 Документация

| Документ | Описание |
|----------|----------|
| [WINDOWS_SETUP_GUIDE.md](docs/WINDOWS_SETUP_GUIDE.md) | Полная инструкция по развертыванию |
| [PASSWORD_CHANGE_GUIDE.md](docs/PASSWORD_CHANGE_GUIDE.md) | Смена пароля администратора |
| [SWAGGER_GUIDE.md](docs/SWAGGER_GUIDE.md) | Инструкция по Swagger API |
| [ADMIN_PANEL_GUIDE.md](docs/ADMIN_PANEL_GUIDE.md) | Руководство по админ-панели |
| [PROJECT_REFACTORING.md](docs/PROJECT_REFACTORING.md) | Описание переработки проекта |

---

## ✅ Чек-лист запуска

- [ ] PostgreSQL запущен
- [ ] Backend запущен (порт 4000)
- [ ] Frontend запущен (порт 3000)
- [ ] Swagger открывается: http://localhost:4000/api/docs
- [ ] Приложение открывается: http://localhost:3000
- [ ] Вход работает: admin@robotics-erp.com / Admin@2026Secure!

---

**Версия:** 1.0  
**Дата:** Декабрь 2026
