import { config } from 'dotenv';
import { resolve } from 'path';
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

// Загружаем переменные окружения из .env файла
config({ path: resolve(__dirname, '../.env') });

console.log('🔍 Диагностика подключения к базе данных...\n');

// Проверяем переменные окружения
console.log('📋 Проверка переменных окружения:');
console.log('  DATABASE_URL:', process.env.DATABASE_URL ? '✅ Найдена' : '❌ НЕ НАЙДЕНА');

if (!process.env.DATABASE_URL) {
  console.error('\n❌ ОШИБКА: Переменная DATABASE_URL не найдена!');
  console.error('💡 Убедитесь, что файл backend/.env существует и содержит строку:');
  console.error('   DATABASE_URL="postgresql://robot_erp:ваш_пароль@localhost:5432/robot_erp_db"');
  process.exit(1);
}

const prisma = new PrismaClient();

async function main() {
  console.log('\n👤 Создание нового администратора...\n');

  // Данные нового администратора
  const email = 'admin@robotics-erp.com';
  const password = 'Admin@2026Secure!';
  const firstName = 'Администратор';
  const lastName = 'Системы';
  
  console.log('📧 Email:', email);
  console.log('🔑 Пароль:', password);
  console.log('👤 Имя:', firstName, lastName);
  console.log('🎭 Роль: admin\n');

  try {
    // Подключаемся к базе данных
    console.log('🔌 Подключение к базе данных...');
    await prisma.$connect();
    console.log('✅ Подключение успешно!\n');

    // Проверяем, существует ли таблица users
    console.log('🔍 Проверка таблицы users...');
    const usersCount = await prisma.user.count();
    console.log(`✅ Таблица users существует. Количество пользователей: ${usersCount}\n`);

    // Проверяем, существует ли пользователь
    console.log('🔍 Проверка существования пользователя...');
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      console.log('⚠️  Пользователь с email', email, 'уже существует');
      console.log('');
      console.log('💡 Используйте reset-password.ts для сброса пароля');
      console.log('   Команда: npx ts-node scripts/reset-password.ts');
      return;
    }

    console.log('✅ Пользователь не существует, создаем нового...\n');

    // Генерируем хэш пароля
    console.log('🔐 Генерация хэша пароля...');
    const hashedPassword = await bcrypt.hash(password, 12);
    console.log('✅ Хэш пароля сгенерирован\n');

    // Создаем нового администратора
    console.log('💾 Создание пользователя в базе данных...');
    const newUser = await prisma.user.create({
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

    console.log('✅ Администратор успешно создан!\n');
    console.log('📋 Данные для входа:');
    console.log('  Email: ' + email);
    console.log('  Пароль: ' + password);
    console.log('  ID: ' + newUser.id);
    console.log('');
    console.log('💡 Теперь вы можете войти в систему на http://localhost:3000');
    
  } catch (error) {
    console.error('\n❌ ОШИБКА:', error.message);
    console.error('\n💡 Возможные причины:');
    console.error('   1. PostgreSQL не запущен');
    console.error('   2. База данных robot_erp_db не существует');
    console.error('   3. Миграции не применены (выполните: npx prisma migrate dev)');
    console.error('   4. Неправильные данные подключения в .env файле');
    console.error('   5. Пользователь robot_erp не имеет прав доступа к базе');
    
    if (error.code === 'P1001') {
      console.error('\n🔧 Решение: Проверьте, что PostgreSQL запущен');
      console.error('   Команда: net start postgresql-x64-17');
    } else if (error.code === 'P1003') {
      console.error('\n🔧 Решение: База данных не существует');
      console.error('   Выполните миграции: npx prisma migrate dev');
    } else if (error.code === 'P1012') {
      console.error('\n🔧 Решение: Ошибка схемы Prisma');
      console.error('   Выполните: npx prisma generate');
    }
    
    process.exit(1);
  } finally {
    await prisma.$disconnect();
    console.log('\n🔌 Отключение от базы данных...');
  }
}

main();
