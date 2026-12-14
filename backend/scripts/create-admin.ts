import { config } from 'dotenv';
import { resolve } from 'path';
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

// Загружаем переменные окружения из .env файла
config({ path: resolve(__dirname, '../.env') });

const prisma = new PrismaClient();

async function main() {
  console.log('👤 Создание нового администратора...');
  console.log('');

  // Данные нового администратора
  const email = 'admin@robotics-erp.com';
  const password = 'Admin@2026Secure!';
  const firstName = 'Администратор';
  const lastName = 'Системы';
  
  // Генерируем хэш пароля
  const hashedPassword = await bcrypt.hash(password, 12);

  try {
    // Проверяем, существует ли пользователь
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      console.log('⚠️  Пользователь с email', email, 'уже существует');
      console.log('');
      console.log('💡 Используйте reset-password.ts для сброса пароля');
      return;
    }

    // Создаем нового администратора
    await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        firstName,
        lastName,
        role: 'admin',
        isApproved: true,
        isActive: true,
      },
    });

    console.log('✅ Администратор успешно создан!');
    console.log('');
    console.log('📧 Email: ' + email);
    console.log('🔑 Пароль: ' + password);
    console.log('👤 Имя: ' + firstName + ' ' + lastName);
    console.log('🎭 Роль: admin');
    console.log('');
    console.log('💡 Теперь вы можете войти в систему с этими данными');
  } catch (error) {
    console.error('❌ Ошибка при создании администратора:', error);
    console.log('');
    console.log('💡 Убедитесь, что:');
    console.log('   1. PostgreSQL запущен');
    console.log('   2. База данных robot_erp_db существует');
  }
}

main()
  .catch((e) => {
    console.error('❌ Критическая ошибка:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
