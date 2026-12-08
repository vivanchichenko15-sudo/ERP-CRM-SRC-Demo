import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Delete, 
  Patch,
  Body, 
  Param, 
  UseGuards,
  HttpCode,
  HttpStatus
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { UsersService, CreateUserDto, UpdateUserDto } from './users.service';

@ApiTags('users')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  @ApiOperation({ summary: 'Получить всех пользователей' })
  @ApiResponse({ status: 200, description: 'Список пользователей' })
  async findAll() {
    return this.usersService.findAll();
  }

  @Get('statistics')
  @ApiOperation({ summary: 'Получить статистику по пользователям' })
  @ApiResponse({ status: 200, description: 'Статистика пользователей' })
  async getStatistics() {
    return this.usersService.getStatistics();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить пользователя по ID' })
  @ApiResponse({ status: 200, description: 'Пользователь' })
  @ApiResponse({ status: 404, description: 'Пользователь не найден' })
  async findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать нового пользователя' })
  @ApiResponse({ status: 201, description: 'Пользователь создан' })
  @ApiResponse({ status: 400, description: 'Невалидные данные' })
  @ApiResponse({ status: 409, description: 'Пользователь уже существует' })
  async create(@Body() data: CreateUserDto) {
    return this.usersService.create(data);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Обновить пользователя' })
  @ApiResponse({ status: 200, description: 'Пользователь обновлен' })
  @ApiResponse({ status: 404, description: 'Пользователь не найден' })
  @ApiResponse({ status: 409, description: 'Email уже используется' })
  async update(@Param('id') id: string, @Body() data: UpdateUserDto) {
    return this.usersService.update(id, data);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Удалить пользователя' })
  @ApiResponse({ status: 200, description: 'Пользователь удален' })
  @ApiResponse({ status: 400, description: 'Нельзя удалить последнего админа' })
  @ApiResponse({ status: 404, description: 'Пользователь не найден' })
  async remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }

  @Patch(':id/approve')
  @ApiOperation({ summary: 'Подтвердить пользователя' })
  @ApiResponse({ status: 200, description: 'Пользователь подтвержден' })
  @ApiResponse({ status: 404, description: 'Пользователь не найден' })
  async approve(@Param('id') id: string) {
    return this.usersService.approve(id);
  }

  @Patch(':id/reject')
  @ApiOperation({ summary: 'Отклонить пользователя' })
  @ApiResponse({ status: 200, description: 'Пользователь отклонен' })
  @ApiResponse({ status: 404, description: 'Пользователь не найден' })
  async reject(@Param('id') id: string) {
    return this.usersService.reject(id);
  }

  @Patch(':id/deactivate')
  @ApiOperation({ summary: 'Деактивировать пользователя' })
  @ApiResponse({ status: 200, description: 'Пользователь деактивирован' })
  @ApiResponse({ status: 404, description: 'Пользователь не найден' })
  async deactivate(@Param('id') id: string) {
    return this.usersService.deactivate(id);
  }

  @Patch(':id/activate')
  @ApiOperation({ summary: 'Активировать пользователя' })
  @ApiResponse({ status: 200, description: 'Пользователь активирован' })
  @ApiResponse({ status: 404, description: 'Пользователь не найден' })
  async activate(@Param('id') id: string) {
    return this.usersService.activate(id);
  }

  @Post(':id/reset-password')
  @ApiOperation({ summary: 'Сбросить пароль пользователя' })
  @ApiResponse({ status: 200, description: 'Пароль сброшен' })
  @ApiResponse({ status: 400, description: 'Невалидный пароль' })
  @ApiResponse({ status: 404, description: 'Пользователь не найден' })
  async resetPassword(
    @Param('id') id: string,
    @Body('newPassword') newPassword: string
  ) {
    return this.usersService.resetPassword(id, newPassword);
  }
}
