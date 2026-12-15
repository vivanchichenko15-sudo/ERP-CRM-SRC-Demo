# 📊 Структура базы данных Robotics ERP

**Версия:** 2.0  
**Дата:** Декабрь 2026  
**Статус:** Утверждено

---

## 🏗️ Иерархия сущностей

### Структура продукта:
```
Project → Model → Node → Subnode → Item
```

### Цепочка закупок:
```
Quotation → Purchase Order → Delivery Batch → Batch Items
```

### Справочники:
- **Wave** (связана с Model через `wave.model_id`)
- **Supplier** (связана с Quotation через `quotation.supplier_id`)

---

## 📋 Таблицы базы данных

### Структура продукта

#### 1. **projects** (Направления)
| Поле | Тип | Описание |
|------|-----|----------|
| id | UUID | Первичный ключ |
| name | VARCHAR(200) | Название ("Антропоморфный робот") |
| code | VARCHAR(50) | Код (уникальный, "ANTHROPO") |
| description | TEXT | Описание |
| status | VARCHAR(50) | Статус: active, paused, inactive |
| responsible_user_id | UUID | Ответственный (связь с users) |
| deadline_date | DATE | Дедлайн проекта |
| created_at | TIMESTAMP | Дата создания |
| updated_at | TIMESTAMP | Дата обновления |

#### 2. **models** (Модели)
| Поле | Тип | Описание |
|------|-----|----------|
| id | UUID | Первичный ключ |
| project_id | UUID | Связь с project |
| name | VARCHAR(200) | Название ("AR4.1") |
| code | VARCHAR(100) | Код (уникальный, "AR4.1") |
| description | TEXT | Описание |
| status | VARCHAR(50) | Статус: planning, in_development, development_completed, assembly, testing, ready |
| deadline_date | DATE | Дедлайн модели (с буфером 1-2 недели) |
| created_at | TIMESTAMP | Дата создания |
| updated_at | TIMESTAMP | Дата обновления |

#### 3. **nodes** (Узлы - укрупненные функциональные блоки)
| Поле | Тип | Описание |
|------|-----|----------|
| id | UUID | Первичный ключ |
| model_id | UUID | Связь с model |
| name | VARCHAR(200) | Название ("АР 4.1. Parts Head") |
| description | TEXT | Описание |
| created_at | TIMESTAMP | Дата создания |
| updated_at | TIMESTAMP | Дата обновления |

#### 4. **subnodes** (Подсборки из PLM)
| Поле | Тип | Описание |
|------|-----|----------|
| id | UUID | Первичный ключ |
| node_id | UUID | Связь с node |
| plm_code | VARCHAR(200) | Код из PLM ("SAR04.1.01.001.00") |
| plm_name | VARCHAR(500) | Название из PLM ("Head assembly") |
| created_at | TIMESTAMP | Дата создания |
| updated_at | TIMESTAMP | Дата обновления |

#### 5. **items** (Элементы/Компоненты)
| Поле | Тип | Описание |
|------|-----|----------|
| id | UUID | Первичный ключ |
| subnode_id | UUID | Связь с subnode |
| decimal_number | VARCHAR(100) | Децимальный номер ("SAR04.01.023.01") |
| name | VARCHAR(500) | Название ("Head electronics frame") |
| revision | VARCHAR(50) | Ревизия ("00", "01", "02") |
| material | VARCHAR(200) | Материал |
| finish | VARCHAR(200) | Покрытие |
| quantity_per_instance | INTEGER | Количество на один экземпляр модели |
| quantity_per_node | INTEGER | Количество на узел (опционально) |
| item_type | VARCHAR(50) | Тип: detail, standard, purchased, assembly |
| status | VARCHAR(50) | Статус: approved, recommended |
| created_at | TIMESTAMP | Дата создания |
| updated_at | TIMESTAMP | Дата обновления |

#### 6. **item_revisions** (История изменений ревизий)
| Поле | Тип | Описание |
|------|-----|----------|
| id | UUID | Первичный ключ |
| item_id | UUID | Связь с item |
| old_revision | VARCHAR(50) | Старая ревизия |
| new_revision | VARCHAR(50) | Новая ревизия |
| change_type | VARCHAR(50) | Тип изменения: changed, added, removed |
| changed_at | TIMESTAMP | Дата изменения |
| notes | TEXT | Примечания |

---

### Цепочка закупок

#### 7. **suppliers** (Поставщики)
| Поле | Тип | Описание |
|------|-----|----------|
| id | UUID | Первичный ключ |
| name | VARCHAR(300) | Название |
| contact_person | VARCHAR(200) | Контактное лицо |
| email | VARCHAR(200) | Email |
| phone | VARCHAR(50) | Телефон |
| address | TEXT | Адрес |
| rating | DECIMAL(3,2) | Рейтинг 0.00 - 5.00 |
| notes | TEXT | Примечания |
| created_at | TIMESTAMP | Дата создания |
| updated_at | TIMESTAMP | Дата обновления |

#### 8. **quotations** (Коммерческие предложения)
| Поле | Тип | Описание |
|------|-----|----------|
| id | UUID | Первичный ключ |
| supplier_id | UUID | Связь с supplier |
| wave_id | UUID | Связь с wave (опционально) |
| quotation_number | VARCHAR(100) | Номер КП |
| quotation_date | DATE | Дата получения КП |
| valid_until | DATE | Действительно до |
| total_amount | DECIMAL(15,2) | Общая сумма |
| currency | VARCHAR(10) | Валюта: USD, RUB, EUR |
| delivery_days | INTEGER | Срок изготовления |
| status | VARCHAR(50) | Статус: received, accepted, rejected, negotiating |
| file_path | TEXT | Путь к файлу КП |
| notes | TEXT | Примечания |
| created_at | TIMESTAMP | Дата создания |
| updated_at | TIMESTAMP | Дата обновления |

#### 9. **quotation_items** (Позиции в КП)
| Поле | Тип | Описание |
|------|-----|----------|
| id | UUID | Первичный ключ |
| quotation_id | UUID | Связь с quotation |
| item_id | UUID | Связь с item (опционально) |
| decimal_number | VARCHAR(100) | Децимальный номер |
| name | VARCHAR(500) | Наименование |
| process | VARCHAR(200) | Тип изготовления (CNC, SLS) |
| material | VARCHAR(200) | Материал |
| finish | VARCHAR(200) | Покрытие |
| unit_cost | DECIMAL(15,2) | Цена за единицу |
| quantity | INTEGER | Количество |
| extended_total | DECIMAL(15,2) | Цена за партию |
| remarks | TEXT | Примечания |

#### 10. **purchase_orders** (Заказы на закупку)
| Поле | Тип | Описание |
|------|-----|----------|
| id | UUID | Первичный ключ |
| wave_id | UUID | Связь с wave (опционально) |
| quotation_id | UUID | Связь с quotation (опционально) |
| order_number | VARCHAR(100) | ID заказа (уникальный) |
| order_date | DATE | Дата создания заказа |
| total_items | INTEGER | Всего элементов в заказе |
| received_items | INTEGER | Получено элементов |
| procurement_status | VARCHAR(50) | Статус закупки: initiative, preparation, quotation, approval, launch, contract, in_production, shipped, received |
| payment_status | VARCHAR(50) | Статус оплаты: not_paid, partial, paid |
| plan_delivery_date | DATE | Плановая дата поставки |
| fact_delivery_date | DATE | Фактическая дата поставки |
| tracking_number | VARCHAR(200) | Трек-номер (опционально) |
| notes | TEXT | Примечания |
| created_at | TIMESTAMP | Дата создания |
| updated_at | TIMESTAMP | Дата обновления |

#### 11. **purchase_order_items** (Элементы в заказе)
| Поле | Тип | Описание |
|------|-----|----------|
| id | UUID | Первичный ключ |
| purchase_order_id | UUID | Связь с purchase_order |
| item_id | UUID | Связь с item |
| quantity_ordered | INTEGER | Заказано |
| quantity_received | INTEGER | Получено |
| status | VARCHAR(50) | Статус: ordered, partial, received, missing |

---

### Батчи поставок

#### 12. **delivery_batches** (Батчи поставок)
| Поле | Тип | Описание |
|------|-----|----------|
| id | UUID | Первичный ключ |
| purchase_order_id | UUID | Связь с purchase_order |
| batch_number | INTEGER | Номер батча (1, 2, 3...) |
| batch_date | DATE | Дата прибытия |
| status | VARCHAR(50) | Статус: not_shipped, in_transit, received, partial |
| tracking_number | VARCHAR(200) | Трек-номер (опционально) |
| total_items | INTEGER | Всего элементов в батче |
| received_items | INTEGER | Получено элементов |
| notes | TEXT | Примечания |
| created_at | TIMESTAMP | Дата создания |
| updated_at | TIMESTAMP | Дата обновления |

#### 13. **batch_items** (Элементы в батче)
| Поле | Тип | Описание |
|------|-----|----------|
| id | UUID | Первичный ключ |
| batch_id | UUID | Связь с delivery_batch |
| item_id | UUID | Связь с item |
| quantity_expected | INTEGER | Ожидалось |
| quantity_received | INTEGER | Получено |
| status | VARCHAR(50) | Статус: received, partial, missing, defective |
| received_date | DATE | Дата получения |
| notes | TEXT | Примечания |

---

### Справочники

#### 14. **waves** (Волны закупок)
| Поле | Тип | Описание |
|------|-----|----------|
| id | UUID | Первичный ключ |
| model_id | UUID | Связь с model |
| wave_number | INTEGER | Номер волны (1, 2, 3...) |
| instances_count | INTEGER | Количество экземпляров для сборки |
| status | VARCHAR(50) | Статус: planned, in_progress, completed |
| created_at | TIMESTAMP | Дата создания |
| updated_at | TIMESTAMP | Дата обновления |

**Уникальность:** [model_id, wave_number]

---

### Пользователи и безопасность

#### 15. **users** (Пользователи)
| Поле | Тип | Описание |
|------|-----|----------|
| id | UUID | Первичный ключ |
| email | VARCHAR(200) | Email (уникальный) |
| password | VARCHAR(255) | Хэш пароля (bcrypt) |
| first_name | VARCHAR(100) | Имя |
| last_name | VARCHAR(100) | Фамилия |
| role | VARCHAR(50) | Роль: admin, production_head, project_manager, procurement_manager, procurement_specialist, warehouse_head, warehouse_worker, viewer |
| is_active | BOOLEAN | Активен |
| is_approved | BOOLEAN | Подтвержден админом |
| last_login | TIMESTAMP | Последний вход |
| created_at | TIMESTAMP | Дата создания |
| updated_at | TIMESTAMP | Дата обновления |

#### 16. **notifications** (Уведомления)
| Поле | Тип | Описание |
|------|-----|----------|
| id | UUID | Первичный ключ |
| user_id | UUID | Связь с user |
| type | VARCHAR(50) | Тип: order_overdue, revision_changed, batch_received |
| priority | VARCHAR(20) | Приоритет: low, medium, high, critical |
| title | VARCHAR(300) | Заголовок |
| message | TEXT | Сообщение |
| entity_type | VARCHAR(50) | Тип сущности: purchase_order, batch, item |
| entity_id | UUID | ID связанной сущности |
| is_read | BOOLEAN | Прочитано |
| created_at | TIMESTAMP | Дата создания |

**Индексы:** user_id, is_read, created_at (DESC)

#### 17. **change_log** (История изменений)
| Поле | Тип | Описание |
|------|-----|----------|
| id | UUID | Первичный ключ |
| user_id | UUID | Кто изменил (опционально) |
| entity_type | VARCHAR(50) | Тип сущности |
| entity_id | UUID | ID сущности |
| action | VARCHAR(50) | Действие: create, update, delete |
| field_name | VARCHAR(100) | Какое поле изменено |
| old_value | TEXT | Старое значение |
| new_value | TEXT | Новое значение |
| created_at | TIMESTAMP | Дата создания |

**Индексы:** [entity_type, entity_id], user_id, created_at (DESC)

---

## 🔗 Связи между таблицами

### Структура продукта:
```
projects (1) → (N) models
models (1) → (N) nodes
nodes (1) → (N) subnodes
subnodes (1) → (N) items
items (1) → (N) item_revisions
```

### Цепочка закупок:
```
suppliers (1) → (N) quotations
quotations (1) → (N) quotation_items
quotations (1) → (N) purchase_orders
purchase_orders (1) → (N) purchase_order_items
purchase_orders (1) → (N) delivery_batches
delivery_batches (1) → (N) batch_items
```

### Связи через поля:
```
waves (N) → (1) models (через wave.model_id)
purchase_orders (N) → (1) waves (через purchase_order.wave_id)
quotation_items (N) → (1) items (через quotation_item.item_id)
purchase_order_items (N) → (1) items (через purchase_order_item.item_id)
batch_items (N) → (1) items (через batch_item.item_id)
```

---

## 📊 Примеры данных

### Project:
```json
{
  "id": "uuid-1",
  "name": "Антропоморфный робот",
  "code": "ANTHROPO",
  "status": "active",
  "responsible_user_id": "uuid-admin",
  "deadline_date": "2026-12-31"
}
```

### Model:
```json
{
  "id": "uuid-2",
  "project_id": "uuid-1",
  "name": "AR4.1",
  "code": "AR4.1",
  "status": "assembly",
  "deadline_date": "2026-03-01"
}
```

### Wave:
```json
{
  "id": "uuid-3",
  "model_id": "uuid-2",
  "wave_number": 1,
  "instances_count": 3,
  "status": "in_progress"
}
```

### Node:
```json
{
  "id": "uuid-4",
  "model_id": "uuid-2",
  "name": "АР 4.1. Parts Head"
}
```

### Subnode:
```json
{
  "id": "uuid-5",
  "node_id": "uuid-4",
  "plm_code": "SAR04.1.01.001.00",
  "plm_name": "Head assembly"
}
```

### Item:
```json
{
  "id": "uuid-6",
  "subnode_id": "uuid-5",
  "decimal_number": "SAR04.01.023.01",
  "name": "Head electronics frame",
  "revision": "00",
  "quantity_per_instance": 1,
  "quantity_per_node": 1,
  "item_type": "detail"
}
```

### Purchase Order:
```json
{
  "id": "uuid-7",
  "wave_id": "uuid-3",
  "order_number": "PO-2026-001",
  "order_date": "2026-01-15",
  "total_items": 200,
  "received_items": 50,
  "procurement_status": "in_production",
  "plan_delivery_date": "2026-02-15"
}
```

### Delivery Batch:
```json
{
  "id": "uuid-8",
  "purchase_order_id": "uuid-7",
  "batch_number": 1,
  "batch_date": "2026-01-30",
  "status": "received",
  "total_items": 50,
  "received_items": 50
}
```

### Batch Item:
```json
{
  "id": "uuid-9",
  "batch_id": "uuid-8",
  "item_id": "uuid-6",
  "quantity_expected": 1,
  "quantity_received": 1,
  "status": "received",
  "received_date": "2026-01-30"
}
```

---

## 🎯 Ключевые особенности

### 1. Разделение структуры продукта и закупок
- **Структура продукта** (Project → Model → Node → Subnode → Item) описывает что нужно произвести
- **Цепочка закупок** (Quotation → Purchase Order → Delivery Batch → Batch Items) описывает как это закупается

### 2. Волны как справочник
- Waves не вложены в иерархию, а связаны через поля
- Позволяет гибко группировать закупки
- Легко фильтровать по волнам

### 3. Батчи поставок
- Позволяют разбивать заказ на части
- Можно начинать сборку до полного получения заказа
- Отслеживание прогресса по каждому батчу

### 4. Количество элементов
- `quantity_per_instance` - количество на один экземпляр модели
- `quantity_per_node` - количество на узел (опционально)
- Позволяет точно планировать закупки

### 5. История ревизий
- Отслеживание изменений ревизий элементов
- Типы изменений: changed, added, removed
- Дата изменения и примечания

---

## 📝 Следующие шаги

1. ✅ Структура БД утверждена
2. ⏳ Создать миграции
3. ⏳ Создать backend модули
4. ⏳ Создать frontend UI
5. ⏳ Тестирование

---

**Версия документа:** 2.0  
**Дата обновления:** Декабрь 2026  
**Статус:** Утверждено
