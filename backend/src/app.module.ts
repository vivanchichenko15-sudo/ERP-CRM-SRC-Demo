import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
import { ProjectsModule } from './projects/projects.module';
import { RevisionsModule } from './revisions/revisions.module';
import { NodesModule } from './nodes/nodes.module';
import { ItemsModule } from './items/items.module';
import { SuppliersModule } from './suppliers/suppliers.module';
import { WavesModule } from './waves/waves.module';
import { PurchaseOrdersModule } from './purchase-orders/purchase-orders.module';
import { QuotationsModule } from './quotations/quotations.module';
import { ProductionPlansModule } from './production-plans/production-plans.module';
import { NotificationsModule } from './notifications/notifications.module';
import { DefectsModule } from './defects/defects.module';
import { ImportModule } from './import/import.module';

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

    // Core entities
    ProjectsModule,
    RevisionsModule,
    NodesModule,
    ItemsModule,

    // Procurement
    SuppliersModule,
    WavesModule,
    PurchaseOrdersModule,
    QuotationsModule,

    // Production
    ProductionPlansModule,

    // Support
    NotificationsModule,
    DefectsModule,
    ImportModule,
  ],
})
export class AppModule {}
