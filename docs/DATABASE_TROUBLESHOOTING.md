# 🔧 Диагностика и решение проблем с базой данных

## 🚨 Проблема: Записи не создаются в базе данных

Если после выполнения `create-admin.bat` записи не появляются в pgAdmin, выполните следующие шаги диагностики.

---

## 📋 Шаг 1: Проверка базы данных

**Дважды кликните на файл:**
```
check-database.bat
```

**Или выполните вручную:**
```cmd
cd C:\Users\vivan\Documents\GitHub\ERP-CRM-SRC-Demo\backend
npx ts-node scripts/check-db.ts
```

**Что вы должны увидеть:**
```
✅ Подключение успешно!

📊 Статистика базы данных:
  👥 Пользователи: 0
  🏗️  Проекты: 0
  🔗 Узлы: 0
  📦 Элементы: 0
  🏢 Поставщики: 0
  📋 Заказы: 0

✅ База данных работает корректно!

⚠️  В базе данных нет пользователей!
💡 Создайте администратора:
   Команда: npx ts-node scripts/create-admin.ts
```

---

## 🔍 Шаг 2: Создание администратора

**Дважды кликните на файл:**
```
create-admin.bat
```

**Или выполните вручную:**
```cmd
cd C:\Users\vivan\Documents\GitHub\ERP-CRM-SRC-Demo\backend
npx ts-node scripts/create-admin.ts
```

**Что вы должны увидеть:**
```
✅ Администратор успешно создан!

📋 Данные для входа:
  Email: admin@robotics-erp.com
  Пароль: Admin@2026Secure!
  ID: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx

💡 Теперь вы можете войти в систему на http://localhost:3000
```

---

## 🆘 Шаг 3: Если ничего не работает

### Проблема 1: "Environment variable not found: DATABASE_URL"

**Решение:**
1. Откройте файл `backend/.env`
2. Убедитесь, что есть строка:
   ```env
   DATABASE_URL="postgresql://robot_erp:ваш_пароль@localhost:5432/robot_erp_db"
   ```
3. Замените `ваш_пароль` на реальный пароль пользователя `robot_erp`

### Проблема 2: "Can't reach database server"

**Решение:**
1. Проверьте, что PostgreSQL запущен:
   ```cmd
   net start postgresql-x64-17
   ```
2. Или через services.msc:
   - Нажмите Win + R
   - Введите: `services.msc`
   - Найдите: `postgresql-x64-17`
   - Статус должен быть: `Выполняется`

### Проблема 3: "Database does not exist"

**Решение:**
1. Выполните миграции:
   ```cmd
   cd C:\Users\vivan\Documents\GitHub\ERP-CRM-SRC-Demo\backend
   npx prisma migrate dev --schema=../prisma/schema.prisma --name init
   ```

### Проблема 4: "Authentication failed"

**Решение:**
1. Проверьте пароль в файле `backend/.env`
2. Убедитесь, что пользователь `robot_erp` создан в PostgreSQL
3. Проверьте права доступа:
   ```sql
   -- В pgAdmin Query Tool:
   GRANT ALL PRIVILEGES ON DATABASE robot_erp_db TO robot_erp;
   GRANT ALL ON SCHEMA public TO robot_erp;
   GRANT ALL ON ALL TABLES IN SCHEMA public TO robot_erp;
   ```

---

## 📊 Шаг 4: Проверка в pgAdmin

1. Откройте **pgAdmin 4**
2. Раскройте: **Servers** → **PostgreSQL 17** → **Databases** → **robot_erp_db**
3. Кликните правой кнопкой на **robot_erp_db** → **Query Tool**
4. Выполните SQL запрос:
   ```sql
   SELECT * FROM users;
   ```
5. Вы должны увидеть запись администратора

---

## 🔄 Шаг 5: Альтернативный способ - через seed

Если скрипты не работают, используйте seed:

```cmd
cd C:\Users\vivan\Documents\GitHub\ERP-CRM-SRC-Demo\backend
npx prisma db seed --schema=../prisma/schema.prisma
```

Это создаст:
- Администратора: `admin@robotics-erp.com` / `Admin@2026Secure!`
- Менеджера: `manager@robotics-erp.com` / `Manager@2026Secure!`
- Тестовый проект: `Антропоморфный робот AR4.1`

---

## 📝 Шаг 6: Полная переустановка базы данных

Если ничего не помогает, переустановите базу данных:

```cmd
# 1. Удалите базу данных (в pgAdmin Query Tool):
DROP DATABASE IF EXISTS robot_erp_db;

# 2. Пересоздайте базу данных:
CREATE DATABASE robot_erp_db OWNER robot_erp;

# 3. Примените миграции:
cd C:\Users\vivan\Documents\GitHub\ERP-CRM-SRC-Demo\backend
npx prisma migrate dev --schema=../prisma/schema.prisma --name init

# 4. Создайте администратора:
npx ts-node scripts/create-admin.ts
```

---

## 📞 Шаг 7: Проверка логов

Если проблема сохраняется, проверьте логи PostgreSQL:

1. Откройте папку: `C:\Program Files\PostgreSQL\17\data\log`
2. Найдите последний файл лога
3. Проверьте ошибки подключения

---

## ✅ Чек-лист

Перед созданием администратора убедитесь:

- [ ] PostgreSQL запущен
- [ ] База данных `robot_erp_db` существует
- [ ] Пользователь `robot_erp` создан
- [ ] Файл `backend/.env` содержит правильную строку `DATABASE_URL`
- [ ] Миграции применены (`npx prisma migrate dev`)
- [ ] Скрипт `check-db.ts` выполняется без ошибок

---

## 🎯 Быстрое решение

Если хотите быстро решить проблему, выполните эти команды по порядку:

```cmd
# 1. Проверьте базу данных
cd C:\Users\vivan\Documents\GitHub\ERP-CRM-SRC-Demo\backend
npx ts-node scripts/check-db.ts

# 2. Примените миграции (если нужно)
npx prisma migrate dev --schema=../prisma/schema.prisma --name init

# 3. Создайте администратора
npx ts-node scripts/create-admin.ts

# 4. Проверьте в pgAdmin
# Откройте pgAdmin → robot_erp_db → Tables → users → View Data
```

---

**Версия документа:** 1.0  
**Дата обновления:** Декабрь 2026  
**Статус:** Актуально
