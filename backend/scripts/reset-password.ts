import { config } from 'dotenv';
import { resolve } from 'path';
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

// Загружаем переменные окружения из .env файла
config({ path: resolve(__dirname, '../.env') });

const prisma = new PrismaClient();

async function main() {
  console.log('🔑 Сброс пароля администратора...');
  console.log('');

  // Новый пароль
  const newPassword = 'Admin@2026Secure!';
  
  // Генерируем хэш пароля
  const hashedPassword = await bcrypt.hash(newPassword, 12);

  // Обновляем пароль в базе данных
  try {
    await prisma.user.update({
      where: { email: 'admin@robotics-erp.com' },
      data: { password: hashedPassword },
    });

    console.log('✅ Пароль успешно сброшен!');
    console.log('');
    console.log('📧 Email: admin@robotics-erp.com');
    console.log('🔑 Новый пароль: ' + newPassword);
    console.log('');
    console.log('💡 Теперь вы можете войти в систему с этими данными');
  } catch (error) {
    console.error('❌ Ошибка при сбросе пароля:', error);
    console.log('');
    console.log('💡 Убедитесь, что:');
    console.log('   1. PostgreSQL запущен');
    console.log('   2. База данных robot_erp_db существует');
    console.log('   3. Пользователь admin@robotics-erp.com существует');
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
