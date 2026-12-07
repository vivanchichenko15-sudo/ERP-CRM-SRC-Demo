import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🔑 Изменение пароля администратора...');

  // Генерируем новый хэш пароля
  const newPassword = 'Admin@2026Secure!'; // Измените на свой пароль
  const hashedPassword = await bcrypt.hash(newPassword, 10);

  // Обновляем пароль в базе данных
  await prisma.user.update({
    where: { email: 'admin@robotics-erp.com' },
    data: { password: hashedPassword },
  });

  console.log('✅ Пароль успешно изменен!');
  console.log('📧 Email: admin@robotics-erp.com');
  console.log('🔑 Новый пароль: ' + newPassword);
}

main()
  .catch((e) => {
    console.error('❌ Ошибка при изменении пароля:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
