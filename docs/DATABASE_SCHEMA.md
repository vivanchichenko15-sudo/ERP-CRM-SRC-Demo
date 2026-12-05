# Схема базы данных Robotics ERP

## Обзор сущностей

```
┌─────────────┐
│   Project   │ ← Проект (Антропоморф, Робособака и т.д.)
└──────┬──────┘
       │
       ├─────────────────┬──────────────────┐
       ↓                 ↓                  ↓
┌─────────────┐  ┌──────────────┐  ┌──────────────┐
│   Node      │  │  Revision    │  │ Production   │
│ (Узел)      │  │ (Ревизия     │  │   Plan       │
│             │  │ спецификации)│  │ (План сборки)│
└──────┬──────┘  └──────────────┘  └──────────────┘
       │
       ├─────────────────┬──────────────────┐
       ↓                 ↓                  ↓
┌─────────────┐  ┌──────────────┐  ┌──────────────┐
│   Item      │  │ Purchase     │  │   Wave       │
│ (Элемент    │  │   Order      │  │ (Волна       │
│ из специки) │  │ (Заказ)      │  │  закупки)    │
└─────────────┘  └──────┬──────┘  └──────────────┘
                        │
                        ├─────────────────┬──────────────────┐
                        ↓                 ↓                  ↓
                 ┌─────────────┐  ┌──────────────┐  ┌──────────────┐
                 │  Supplier   │  │  Quotation   │  │   Payment    │
                 │ (Поставщик) │  │ (КП)         │  │   (Оплата)   │
                 └─────────────┘  └──────────────┘  └──────────────┘
```

## Таблицы

### 1. projects (Проекты)
```sql
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL, -- "Антропоморфный робот AR4.1"
    code VARCHAR(50) UNIQUE NOT NULL, -- "AR4.1"
    description TEXT,
    status VARCHAR(50) DEFAULT 'active', -- active, completed, archived
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### 2. revisions (Ревизии спецификаций)
```sql
CREATE TABLE revisions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    revision_number INTEGER NOT NULL, -- 1, 2, 3...
    spec_file_path TEXT, -- путь к файлу спецификации из NX
    spec_file_name VARCHAR(500),
    import_date TIMESTAMP DEFAULT NOW(),
    is_active BOOLEAN DEFAULT true, -- текущая активная ревизия
    notes TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE(project_id, revision_number)
);
```

### 3. nodes (Узлы проекта)
```sql
CREATE TABLE nodes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    name VARCHAR(200) NOT NULL, -- "Платформа ходьбы", "Манипулятор"
    code VARCHAR(100),
    description TEXT,
    assembly_start_date DATE, -- плановая дата начала сборки
    assembly_end_date DATE, -- плановая дата окончания сборки
    buffer_days INTEGER DEFAULT 7, -- буфер до начала сборки
    status VARCHAR(50) DEFAULT 'planning', -- planning, in_progress, completed, delayed
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### 4. items (Элементы из спецификации)
```sql
CREATE TABLE items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    revision_id UUID REFERENCES revisions(id) ON DELETE CASCADE,
    decimal_number VARCHAR(100) NOT NULL, -- децимальный номер из NX
    name VARCHAR(500) NOT NULL,
    revision INTEGER DEFAULT 0,
    material VARCHAR(200),
    finish VARCHAR(200),
    weight DECIMAL(10,3),
    length DECIMAL(10,3),
    width DECIMAL(10,3),
    height DECIMAL(10,3),
    item_type VARCHAR(50), -- detail, standard, purchased, assembly
    is_assembly BOOLEAN DEFAULT false, -- это сборочная единица?
    created_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE(revision_id, decimal_number)
);
```

### 5. node_items (Связь узлов и элементов)
```sql
CREATE TABLE node_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    node_id UUID REFERENCES nodes(id) ON DELETE CASCADE,
    item_id UUID REFERENCES items(id) ON DELETE CASCADE,
    quantity_per_node INTEGER NOT NULL DEFAULT 1, -- количество на 1 узел
    total_quantity INTEGER NOT NULL, -- общее количество (с учетом кол-ва узлов)
    
    UNIQUE(node_id, item_id)
);
```

### 6. suppliers (Поставщики)
```sql
CREATE TABLE suppliers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(300) NOT NULL,
    inn VARCHAR(20),
    contact_person VARCHAR(200),
    email VARCHAR(200),
    phone VARCHAR(50),
    address TEXT,
    rating DECIMAL(3,2), -- рейтинг 0.00 - 5.00
    is_verified BOOLEAN DEFAULT false,
    notes TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### 7. waves (Волны закупок)
```sql
CREATE TABLE waves (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    revision_id UUID REFERENCES revisions(id) ON DELETE CASCADE,
    wave_number INTEGER NOT NULL, -- номер волны
    wave_date DATE NOT NULL, -- дата волны
    wave_type VARCHAR(50), -- purchased, manufactured, mixed
    total_kits INTEGER NOT NULL, -- количество комплектов
    status VARCHAR(50) DEFAULT 'planning', -- planning, in_progress, completed
    notes TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE(project_id, revision_id, wave_number)
);
```

### 8. purchase_orders (Заказы на закупку)
```sql
CREATE TABLE purchase_orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Связи
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    node_id UUID REFERENCES nodes(id) ON DELETE SET NULL,
    wave_id UUID REFERENCES waves(id) ON DELETE SET NULL,
    supplier_id UUID REFERENCES suppliers(id) ON DELETE SET NULL,
    item_id UUID REFERENCES items(id) ON DELETE SET NULL, -- если заказ по спецификации
    
    -- Основная информация
    order_number VARCHAR(100), -- ID заказа (уникальный)
    order_type VARCHAR(50) NOT NULL, -- project, personal, internal
    item_name VARCHAR(500) NOT NULL, -- название (из спецификации или вручную)
    decimal_number VARCHAR(100), -- децимальный номер (если есть)
    quantity INTEGER NOT NULL,
    unit_price DECIMAL(15,2),
    total_price DECIMAL(15,2),
    currency VARCHAR(10) DEFAULT 'RUB',
    
    -- Статусы
    procurement_status VARCHAR(50) DEFAULT 'initiative', -- статус закупки
    production_status VARCHAR(50), -- статус производства
    delivery_status VARCHAR(50), -- статус доставки
    payment_status VARCHAR(50) DEFAULT 'not_paid', -- статус оплаты
    
    -- Даты
    initiative_date DATE, -- дата инициативы
    preparation_date DATE, -- дата подготовки ТЗ
    quotation_date DATE, -- дата получения КП
    approval_date DATE, -- дата согласования
    launch_date DATE, -- дата запуска
    contract_date DATE, -- дата контрактования
    production_start_date DATE, -- начало производства
    plan_delivery_date DATE, -- плановая дата поставки
    fact_delivery_date DATE, -- фактическая дата поставки
    warehouse_acceptance_date DATE, -- дата приемки на склад
    
    -- Дополнительная информация
    quotation_number VARCHAR(100), -- номер КП
    contract_number VARCHAR(100), -- номер договора
    tracking_number VARCHAR(200), -- трек-номер
    payment_terms VARCHAR(200), -- условия оплаты
    delivery_terms VARCHAR(200), -- условия доставки
    notes TEXT,
    
    -- Метаданные
    initiated_by UUID, -- кто инициировал
    responsible_user_id UUID, -- ответственный
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Индексы для производительности
CREATE INDEX idx_po_project ON purchase_orders(project_id);
CREATE INDEX idx_po_node ON purchase_orders(node_id);
CREATE INDEX idx_po_supplier ON purchase_orders(supplier_id);
CREATE INDEX idx_po_status ON purchase_orders(procurement_status);
CREATE INDEX idx_po_plan_date ON purchase_orders(plan_delivery_date);
CREATE INDEX idx_po_fact_date ON purchase_orders(fact_delivery_date);
```

### 9. quotations (Коммерческие предложения)
```sql
CREATE TABLE quotations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    supplier_id UUID REFERENCES suppliers(id) ON DELETE CASCADE,
    wave_id UUID REFERENCES waves(id) ON DELETE SET NULL,
    quotation_number VARCHAR(100) NOT NULL,
    quotation_date DATE NOT NULL,
    valid_until DATE,
    total_amount DECIMAL(15,2),
    currency VARCHAR(10) DEFAULT 'USD',
    delivery_days INTEGER,
    file_path TEXT, -- путь к файлу quotation
    status VARCHAR(50) DEFAULT 'received', -- received, accepted, rejected, negotiating
    notes TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### 10. quotation_items (Позиции в quotation)
```sql
CREATE TABLE quotation_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quotation_id UUID REFERENCES quotations(id) ON DELETE CASCADE,
    item_id UUID REFERENCES items(id) ON DELETE SET NULL,
    decimal_number VARCHAR(100),
    item_name VARCHAR(500) NOT NULL,
    process VARCHAR(200), -- CNC, SLS и т.д.
    material VARCHAR(200),
    finish VARCHAR(200),
    unit_cost DECIMAL(15,2),
    quantity INTEGER,
    extended_total DECIMAL(15,2),
    remarks TEXT,
    
    -- Для сверки с part list
    matches_part_list BOOLEAN DEFAULT false,
    differences TEXT -- описание расхождений
);
```

### 11. production_plans (План производства)
```sql
CREATE TABLE production_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    plan_quarter VARCHAR(10), -- "Q2 2027"
    target_quantity INTEGER NOT NULL, -- сколько роботов нужно собрать
    monthly_targets JSONB, -- {"1": 1, "2": 2, "3": 1} - по месяцам
    start_date DATE,
    end_date DATE,
    flexibility_days INTEGER DEFAULT 30, -- насколько можно сдвигать
    approved_by UUID,
    approved_at TIMESTAMP,
    status VARCHAR(50) DEFAULT 'draft', -- draft, approved, in_progress, completed
    notes TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### 12. users (Пользователи)
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(200) UNIQUE NOT NULL,
    google_id VARCHAR(200) UNIQUE,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    role VARCHAR(50) NOT NULL, -- admin, production_head, project_manager, procurement_manager, procurement_specialist, warehouse_head, warehouse_worker
    is_active BOOLEAN DEFAULT true,
    is_approved BOOLEAN DEFAULT false, -- подтвержден админом
    avatar_url TEXT,
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### 13. notifications (Уведомления)
```sql
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL, -- order_overdue, revision_changed, delivery_arrived, project_risk
    priority VARCHAR(20) DEFAULT 'medium', -- low, medium, high, critical
    title VARCHAR(300) NOT NULL,
    message TEXT NOT NULL,
    entity_type VARCHAR(50), -- purchase_order, project, node, revision
    entity_id UUID,
    is_read BOOLEAN DEFAULT false,
    read_at TIMESTAMP,
    sent_email BOOLEAN DEFAULT false,
    sent_email_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(is_read);
CREATE INDEX idx_notifications_created ON notifications(created_at);
```

### 14. change_log (История изменений)
```sql
CREATE TABLE change_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    entity_type VARCHAR(50) NOT NULL,
    entity_id UUID NOT NULL,
    action VARCHAR(50) NOT NULL, -- create, update, delete, status_change
    field_name VARCHAR(100),
    old_value TEXT,
    new_value TEXT,
    comment TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_change_log_entity ON change_log(entity_type, entity_id);
CREATE INDEX idx_change_log_user ON change_log(user_id);
CREATE INDEX idx_change_log_created ON change_log(created_at);
```

### 15. defects (Дефекты данных)
```sql
CREATE TABLE defects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_type VARCHAR(50) NOT NULL,
    entity_id UUID NOT NULL,
    defect_type VARCHAR(100) NOT NULL, -- missing_plan_date, missing_order_id, missing_status, revision_mismatch
    severity VARCHAR(20) DEFAULT 'medium', -- low, medium, high, critical
    description TEXT,
    is_resolved BOOLEAN DEFAULT false,
    resolved_at TIMESTAMP,
    resolved_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_defects_entity ON defects(entity_type, entity_id);
CREATE INDEX idx_defects_resolved ON defects(is_resolved);
```

### 16. attachments (Вложения)
```sql
CREATE TABLE attachments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_type VARCHAR(50) NOT NULL,
    entity_id UUID NOT NULL,
    file_name VARCHAR(500) NOT NULL,
    file_path TEXT NOT NULL,
    file_size BIGINT,
    mime_type VARCHAR(100),
    uploaded_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_attachments_entity ON attachments(entity_type, entity_id);
```

## Связи и ограничения

### Внешние ключи
- Все связи с `ON DELETE CASCADE` для зависимых данных
- `ON DELETE SET NULL` для опциональных связей

### Уникальные ограничения
- `projects.code` - код проекта уникален
- `revisions(project_id, revision_number)` - номер ревизии уникален в рамках проекта
- `items(revision_id, decimal_number)` - децимальный номер уникален в рамках ревизии
- `node_items(node_id, item_id)` - элемент уникален в рамках узла
- `waves(project_id, revision_id, wave_number)` - номер волны уникален
- `users.email` - email уникален

## Индексы для производительности

### Критичные индексы
```sql
-- Заказы по проекту и статусу
CREATE INDEX idx_po_project_status ON purchase_orders(project_id, procurement_status);

-- Заказы по датам (для Ганта)
CREATE INDEX idx_po_dates ON purchase_orders(plan_delivery_date, fact_delivery_date);

-- Уведомления для пользователя
CREATE INDEX idx_notifications_user_unread ON notifications(user_id, is_read, created_at DESC);

-- История изменений
CREATE INDEX idx_change_log_entity_time ON change_log(entity_type, entity_id, created_at DESC);
```

## Функции и триггеры

### Автоматическое обновление updated_at
```sql
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_nodes_updated_at BEFORE UPDATE ON nodes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_purchase_orders_updated_at BEFORE UPDATE ON purchase_orders
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### Автоматическое создание дефектов
```sql
CREATE OR REPLACE FUNCTION check_purchase_order_defects()
RETURNS TRIGGER AS $$
BEGIN
    -- Проверка отсутствия плановой даты
    IF NEW.plan_delivery_date IS NULL AND NEW.procurement_status NOT IN ('initiative', 'preparation') THEN
        INSERT INTO defects (entity_type, entity_id, defect_type, severity, description)
        VALUES ('purchase_order', NEW.id, 'missing_plan_date', 'high', 'Отсутствует плановая дата поставки');
    END IF;
    
    -- Проверка отсутствия ID заказа
    IF NEW.order_number IS NULL AND NEW.procurement_status NOT IN ('initiative', 'preparation', 'quotation') THEN
        INSERT INTO defects (entity_type, entity_id, defect_type, severity, description)
        VALUES ('purchase_order', NEW.id, 'missing_order_id', 'medium', 'Отсутствует ID заказа');
    END IF;
    
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER check_po_defects AFTER INSERT OR UPDATE ON purchase_orders
    FOR EACH ROW EXECUTE FUNCTION check_purchase_order_defects();
```

## Миграции

Используем Prisma Migrate для управления схемой:
```bash
npx prisma migrate dev --name init
npx prisma migrate deploy # для production
```

## Seed данные

Для тестирования создадим seed скрипты:
- Тестовые проекты
- Тестовые пользователи с разными ролями
- Примеры заказов с разными статусами
