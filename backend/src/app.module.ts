import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
import { ProjectsModule } from './projects/projects.module';
import { ModelsModule } from './models/models.module';
import { NodesModule } from './nodes/nodes.module';
import { SubnodesModule } from './subnodes/subnodes.module';
import { ItemsModule } from './items/items.module';
import { SuppliersModule } from './suppliers/suppliers.module';
import { WavesModule } from './waves/waves.module';
import { QuotationsModule } from './quotations/quotations.module';
import { PurchaseOrdersModule } from './purchase-orders/purchase-orders.module';
import { DeliveryBatchesModule } from './delivery-batches/delivery-batches.module';
import { NotificationsModule } from './notifications/notifications.module';
// import { ImportModule } from './import/import.module'; // Временно отключен - использует старую структуру БД

@Module({
  imports: [
    // Config
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Rate Limiting (защита от brute-force атак)
    ThrottlerModule.forRoot([{
      ttl: 60000, // 1 минута
      limit: 100, // 100 запросов в минуту
    }]),

    // Database
    PrismaModule,

    // Auth & Users
    AuthModule,
    UsersModule,
    RolesModule,

    // Структура продукта
    ProjectsModule,
    ModelsModule,
    NodesModule,
    SubnodesModule,
    ItemsModule,

    // Цепочка закупок
    SuppliersModule,
    WavesModule,
    QuotationsModule,
    PurchaseOrdersModule,
    DeliveryBatchesModule,

    // Поддержка
    NotificationsModule,
    // ImportModule, // Временно отключен - использует старую структуру БД
  ],
})
export class AppModule {}
