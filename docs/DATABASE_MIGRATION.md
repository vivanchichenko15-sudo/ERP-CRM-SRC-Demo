# 🗄️ Миграция базы данных

**Версия:** 2.0  
**Дата:** Декабрь 2026

---

## 📋 Что изменилось

Структура базы данных была полностью переработана:

### Удалены старые таблицы:
- revisions (заменена на item_revisions)
- node_items (заменена на прямую связь через subnodes)
- production_plans (временно удалена, будет добавлена позже)
- defects (временно удалена, будет добавлена позже)
- attachments (временно удалена, будет добавлена позже)

### Добавлены новые таблицы:
- **delivery_batches** - батчи поставок
- **batch_items** - элементы в батче
- **item_revisions** - история изменений ревизий
- **purchase_order_items** - элементы в заказе

### Изменены существующие таблицы:
- **projects** - добавлены deadline_date, responsible_user_id
- **models** - добавлены deadline_date, status
- **nodes** - упрощена структура
- **subnodes** - новая таблица для подсборок PLM
- **items** - добавлены quantity_per_instance, quantity_per_node
- **waves** - теперь справочник, связан с models
- **purchase_orders** - добавлены total_items, received_items
- **quotations** - добавлена связь с waves

---

## 🚀 Инструкция по миграции

### Шаг 1: Остановите backend

Если backend запущен, остановите его:
```bash
# В окне backend нажмите Ctrl+C
```

### Шаг 2: Создайте резервную копию базы данных

**Вариант 1: Через pgAdmin**
1. Откройте pgAdmin 4
2. Правой кнопкой на **robot_erp_db** → **Backup**
3. Выберите формат: **Custom**
4. Укажите путь для сохранения
5. Нажмите **Backup**

**Вариант 2: Через командную строку**
```bash
pg_dump -U robot_erp -d robot_erp_db > backup_$(date +%Y%m%d).sql
```

### Шаг 3: Удалите старую базу данных (ОПАСНО!)

**⚠️ ВНИМАНИЕ:** Это удалит все данные! Убедитесь, что у вас есть резервная копия!

**Вариант 1: Через pgAdmin**
1. Откройте pgAdmin 4
2. Правой кнопкой на **robot_erp_db** → **Delete/Drop**
3. Подтвердите удаление

**Вариант 2: Через командную строку**
```bash
dropdb -U robot_erp robot_erp_db
```

### Шаг 4: Создайте новую базу данных

**Вариант 1: Через pgAdmin**
1. Правой кнопкой на **Databases** → **Create** → **Database**
2. Database name: `robot_erp_db`
3. Owner: `robot_erp`
4. Нажмите **Save**

**Вариант 2: Через командную строку**
```bash
createdb -U robot_erp robot_erp_db
```

### Шаг 5: Примените миграции

Перейдите в папку backend и выполните:

```bash
cd C:\Users\vivan\Documents\GitHub\ERP-CRM-SRC-Demo\backend

# Сгенерируйте Prisma Client
npx prisma generate --schema=../prisma/schema.prisma

# Создайте миграцию
npx prisma migrate dev --schema=../prisma/schema.prisma --name init_v2

# Примените миграцию
npx prisma migrate deploy --schema=../prisma/schema.prisma
```

### Шаг 6: Создайте администратора

```bash
npx ts-node scripts/create-admin.ts
```

### Шаг 7: Запустите backend

```bash
npm run start:dev
```

---

## 🔍 Проверка миграции

### Проверьте таблицы в pgAdmin

1. Откройте pgAdmin 4
2. Раскройте: **Servers** → **PostgreSQL 17** → **Databases** → **robot_erp_db** → **Schemas** → **public** → **Tables**
3. Вы должны увидеть следующие таблицы:

**Структура продукта:**
- ✅ projects
- ✅ models
- ✅ nodes
- ✅ subnodes
- ✅ items
- ✅ item_revisions

**Цепочка закупок:**
- ✅ suppliers
- ✅ quotations
- ✅ quotation_items
- ✅ purchase_orders
- ✅ purchase_order_items
- ✅ delivery_batches
- ✅ batch_items

**Справочники:**
- ✅ waves

**Пользователи:**
- ✅ users
- ✅ notifications
- ✅ change_log

### Проверьте данные

```sql
-- Проверьте количество таблиц
SELECT COUNT(*) FROM information_schema.tables 
WHERE table_schema = 'public';

-- Должно быть: 17 таблиц
```

---

## 🆘 Решение проблем

### Проблема 1: "Database already exists"

**Решение:**
```bash
# Удалите базу данных
dropdb -U robot_erp robot_erp_db

# Создайте заново
createdb -U robot_erp robot_erp_db
```

### Проблема 2: "Migration failed"

**Решение:**
```bash
# Сбросьте миграции
npx prisma migrate reset --schema=../prisma/schema.prisma

# Примените заново
npx prisma migrate dev --schema=../prisma/schema.prisma --name init_v2
```

### Проблема 3: "Prisma Client not generated"

**Решение:**
```bash
npx prisma generate --schema=../prisma/schema.prisma
```

### Проблема 4: "Cannot connect to database"

**Решение:**
1. Проверьте, что PostgreSQL запущен
2. Проверьте файл `backend/.env`:
   ```env
   DATABASE_URL="postgresql://robot_erp:ваш_пароль@localhost:5432/robot_erp_db"
   ```
3. Проверьте, что пользователь `robot_erp` существует

---

## 📊 Восстановление данных из резервной копии

Если вам нужно восстановить данные из старой базы:

### Шаг 1: Создайте новую базу данных

```bash
createdb -U robot_erp robot_erp_db_restored
```

### Шаг 2: Примените миграции к новой базе

```bash
DATABASE_URL="postgresql://robot_erp:ваш_пароль@localhost:5432/robot_erp_db_restored" \
npx prisma migrate deploy --schema=../prisma/schema.prisma
```

### Шаг 3: Восстановите данные

```bash
psql -U robot_erp -d robot_erp_db_restored < backup_20261214.sql
```

### Шаг 4: Мигрируйте данные вручную

Из-за изменения структуры, некоторые данные нужно будет перенести вручную:

1. **Старая таблица `revisions`** → **Новая таблица `item_revisions`**
   - Измените структуру полей
   - Перенесите данные

2. **Старая таблица `node_items`** → **Новая структура через `subnodes`**
   - Создайте subnodes для каждого node
   - Перенесите items в subnodes

3. **Старая таблица `production_plans`** → **Временно удалена**
   - Данные можно экспортировать в CSV
   - Будет добавлена позже в новой структуре

---

## ✅ Чек-лист миграции

- [ ] Остановлен backend
- [ ] Создана резервная копия базы данных
- [ ] Удалена старая база данных
- [ ] Создана новая база данных
- [ ] Применены миграции
- [ ] Создан администратор
- [ ] Запущен backend
- [ ] Проверены таблицы в pgAdmin (17 таблиц)
- [ ] Проверена работа приложения

---

## 📝 Следующие шаги

После успешной миграции:

1. ✅ Структура БД готова
2. ⏳ Создать backend модули для новых сущностей
3. ⏳ Создать frontend UI для управления проектами
4. ⏳ Тестирование CRUD операций
5. ⏳ Тестирование связей между сущностями

---

**Версия документа:** 2.0  
**Дата обновления:** Декабрь 2026  
**Статус:** Готово к выполнению
