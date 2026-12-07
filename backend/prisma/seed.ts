import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Начинаем заполнение базы данных...');

  // Создаем администратора
  const adminPassword = await bcrypt.hash('Admin@2026Secure!', 12);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@robotics-erp.com' },
    update: {},
    create: {
      email: 'admin@robotics-erp.com',
      password: adminPassword,
      firstName: 'Админ',
      lastName: 'Системы',
      role: 'admin',
      isApproved: true,
      isActive: true,
    },
  });

  console.log('✅ Создан администратор:', admin.email);
  console.log('📧 Email: admin@robotics-erp.com');
  console.log('🔑 Пароль: Admin@2026Secure!');

  // Создаем тестового пользователя (менеджер по закупкам)
  const managerPassword = await bcrypt.hash('Manager@2026Secure!', 12);
  
  const manager = await prisma.user.upsert({
    where: { email: 'manager@robotics-erp.com' },
    update: {},
    create: {
      email: 'manager@robotics-erp.com',
      password: managerPassword,
      firstName: 'Иван',
      lastName: 'Петров',
      role: 'procurement_manager',
      isApproved: true,
      isActive: true,
    },
  });

  console.log('✅ Создан менеджер по закупкам:', manager.email);
  console.log('📧 Email: manager@robotics-erp.com');
  console.log('🔑 Пароль: Manager@2026Secure!');

  // Создаем тестовый проект
  const project = await prisma.project.upsert({
    where: { code: 'AR4.1' },
    update: {},
    create: {
      name: 'Антропоморфный робот AR4.1',
      code: 'AR4.1',
      description: 'Антропоморфный робот с двумя руками и системой зрения',
      status: 'active',
    },
  });

  console.log('✅ Создан тестовый проект:', project.name);

  console.log('\n🎉 Заполнение базы данных завершено!');
  console.log('\n📋 Данные для входа:');
  console.log('Администратор:');
  console.log('  Email: admin@robotics-erp.com');
  console.log('  Пароль: Admin@2026Secure!');
  console.log('\nМенеджер по закупкам:');
  console.log('  Email: manager@robotics-erp.com');
  console.log('  Пароль: Manager@2026Secure!');
  console.log('\n⚠️  ВАЖНО: После первого входа рекомендуется сменить пароль!');
}

main()
  .catch((e) => {
    console.error('❌ Ошибка при заполнении базы данных:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
