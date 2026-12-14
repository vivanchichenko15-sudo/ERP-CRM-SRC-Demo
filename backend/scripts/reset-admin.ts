import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function resetPassword() {
  console.log('🔐 Сброс пароля администратора...\n');

  const email = 'admin@robotics-erp.com';
  const newPassword = 'Admin@2026Secure!';

  try {
    // Проверяем существование пользователя
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      console.log('❌ Пользователь не найден. Создаем нового...\n');
      
      // Создаем нового администратора
      const hashedPassword = await bcrypt.hash(newPassword, 12);
      await prisma.user.create({
        data: {
          email,
          password: hashedPassword,
          firstName: 'Администратор',
          lastName: 'Системы',
          role: 'admin',
          isApproved: true,
          isActive: true,
        },
      });

      console.log('✅ Администратор создан!\n');
    } else {
      // Обновляем пароль существующего пользователя
      const hashedPassword = await bcrypt.hash(newPassword, 12);
      await prisma.user.update({
        where: { email },
        data: { password: hashedPassword },
      });

      console.log('✅ Пароль обновлен!\n');
    }

    console.log('📧 Email: admin@robotics-erp.com');
    console.log('🔑 Пароль: Admin@2026Secure!\n');
    console.log('💡 Теперь вы можете войти в систему');
  } catch (error) {
    console.error('❌ Ошибка:', error);
  } finally {
    await prisma.$disconnect();
  }
}

resetPassword();
