# 🔄 Переработка проекта Robotics ERP

## 📋 Текущие проблемы

### 1. Swagger не открывается
**Проблема:** Swagger настроен после глобального префикса, что вызывает конфликт маршрутов.

**Решение:** ✅ ИСПРАВЛЕНО
- Swagger setup перемещен ДО `setGlobalPrefix`
- Путь изменен на `/api/docs`

### 2. Неверный пароль администратора
**Проблема:** Пароль в базе данных не совпадает с ожидаемым.

**Решение:** ✅ ИСПРАВЛЕНО
- Создан скрипт `reset-admin.ts` для сброса пароля
- Новый пароль: `Admin@2026Secure!`

### 3. Структурные проблемы
**Проблема:** Middleware и конфигурация разбросаны по проекту.

**Решение:** ⏳ В ПРОЦЕССЕ
- Удалены проблемные middleware
- Упрощена конфигурация

---

## ✅ Что исправлено

### 1. Backend (main.ts)
```typescript
// Правильный порядок:
1. Helmet middleware
2. CORS
3. Validation
4. Swagger (ДО global prefix)
5. Global prefix (ПОСЛЕ Swagger)
```

### 2. Сброс пароля
Создан скрипт: `backend/scripts/reset-admin.ts`

**Использование:**
```bash
cd backend
npx ts-node scripts/reset-admin.ts
```

**Результат:**
- Email: `admin@robotics-erp.com`
- Пароль: `Admin@2026Secure!`

---

## 🚀 Следующие шаги

### Шаг 1: Опубликуйте изменения
Нажмите кнопку **"Опубликовать на GitHub"**

### Шаг 2: Получите изменения
```bash
# В GitHub Desktop
Pull origin
```

### Шаг 3: Сбросьте пароль администратора
```bash
cd C:\Users\vivan\Documents\GitHub\ERP-CRM-SRC-Demo\backend
npx ts-node scripts/reset-admin.ts
```

### Шаг 4: Перезапустите backend
```bash
# Остановите (Ctrl+C)
npm run start:dev
```

### Шаг 5: Проверьте Swagger
Откройте браузер: **http://localhost:4000/api/docs**

Должна открыться страница Swagger UI.

### Шаг 6: Войдите в систему
Откройте: **http://localhost:3000**

**Данные для входа:**
- Email: `admin@robotics-erp.com`
- Пароль: `Admin@2026Secure!`

---

## 📊 Структура проекта (после переработки)

```
backend/
├── src/
│   ├── main.ts                    # ✅ Исправлен (Swagger порядок)
│   ├── app.module.ts              # ✅ Упрощен
│   ├── auth/
│   │   ├── auth.module.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── strategies/
│   │       └── jwt.strategy.ts
│   ├── users/
│   │   ├── users.module.ts
│   │   ├── users.controller.ts
│   │   └── users.service.ts
│   ├── roles/
│   │   ├── roles.module.ts
│   │   ├── roles.controller.ts
│   │   └── roles.service.ts
│   ├── common/
│   │   ├── guards/
│   │   │   └── auth-throttler.guard.ts
│   │   └── validators/
│   │       └── password.validator.ts
│   ├── projects/
│   ├── revisions/
│   ├── nodes/
│   ├── items/
│   ├── suppliers/
│   ├── waves/
│   ├── purchase-orders/
│   ├── quotations/
│   ├── production-plans/
│   ├── notifications/
│   ├── defects/
│   └── import/
├── scripts/
│   ├── reset-admin.ts             # ✅ НОВОЕ (сброс пароля)
│   ├── create-admin.ts
│   └── check-db.ts
├── prisma/
│   └── schema.prisma
└── .env

frontend/
├── src/
│   ├── pages/
│   │   ├── LoginPage.tsx          # ✅ Добавлено поле подтверждения пароля
│   │   ├── DashboardPage.tsx
│   │   ├── ProjectsPage.tsx
│   │   └── admin/
│   │       ├── UsersManagementPage.tsx
│   │       └── RolesManagementPage.tsx
│   ├── store/
│   │   └── authStore.ts
│   ├── services/
│   │   └── api.ts
│   └── App.tsx
└── .env
```

---

## 🎯 План дальнейшей разработки

### Фаза 1: Базовый функционал (текущая)
- ✅ Аутентификация
- ✅ Управление пользователями
- ✅ Управление ролями
- ✅ Swagger API

### Фаза 2: Управление проектами
- [ ] CRUD для проектов
- [ ] CRUD для узлов
- [ ] CRUD для элементов
- [ ] Визуализация структуры

### Фаза 3: Управление закупками
- [ ] CRUD для поставщиков
- [ ] CRUD для заказов
- [ ] CRUD для КП
- [ ] Управление волнами

### Фаза 4: Интеграции
- [ ] Импорт из NX
- [ ] Экспорт данных
- [ ] Уведомления

---

## 🔧 Технические улучшения

### 1. Упрощение middleware
- ❌ Удален `HelmetMiddleware` (используется напрямую)
- ❌ Удален `SecurityLoggerMiddleware` (проблемы с контекстом)
- ✅ Используется `helmet()` напрямую

### 2. Исправление Swagger
- ✅ Swagger setup ДО global prefix
- ✅ Правильный путь: `/api/docs`

### 3. Управление паролями
- ✅ Скрипт сброса пароля
- ✅ Валидация сложности пароля
- ✅ bcrypt хэширование (12 раундов)

---

## 📝 Чек-лист проверки

После выполнения всех шагов проверьте:

- [ ] Backend запущен без ошибок
- [ ] Swagger открывается: http://localhost:4000/api/docs
- [ ] Frontend запущен: http://localhost:3000
- [ ] Вход работает: admin@robotics-erp.com / Admin@2026Secure!
- [ ] Админ-панель доступна
- [ ] Управление пользователями работает
- [ ] Управление ролями работает

---

## 🆘 Решение проблем

### Проблема: Swagger не открывается
**Решение:** Убедитесь, что backend запущен и путь правильный: `http://localhost:4000/api/docs`

### Проблема: Неверный пароль
**Решение:** Выполните скрипт сброса пароля:
```bash
npx ts-node scripts/reset-admin.ts
```

### Проблема: Порт занят
**Решение:** Найдите и завершите процесс:
```bash
netstat -ano | findstr :4000
taskkill /PID <номер> /F
```

---

**Версия документа:** 1.0  
**Дата:** Декабрь 2026  
**Статус:** Актуально
