import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { ModelsService } from './models.service';

@ApiTags('models')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('models')
export class ModelsController {
  constructor(private modelsService: ModelsService) {}

  @Get()
  @ApiOperation({ summary: 'Получить все модели' })
  @ApiQuery({ name: 'projectId', required: false, description: 'Фильтр по проекту' })
  @ApiResponse({ status: 200, description: 'Список моделей' })
  async findAll(@Query('projectId') projectId?: string) {
    return this.modelsService.findAll(projectId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить модель по ID' })
  @ApiResponse({ status: 200, description: 'Модель' })
  @ApiResponse({ status: 404, description: 'Модель не найдена' })
  async findOne(@Param('id') id: string) {
    return this.modelsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать новую модель' })
  @ApiResponse({ status: 201, description: 'Модель создана' })
  @ApiResponse({ status: 400, description: 'Невалидные данные' })
  async create(@Body() data: { projectId: string; name: string; code: string; description?: string; deadlineDate?: Date }) {
    return this.modelsService.create(data);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Обновить модель' })
  @ApiResponse({ status: 200, description: 'Модель обновлена' })
  @ApiResponse({ status: 404, description: 'Модель не найдена' })
  async update(@Param('id') id: string, @Body() data: Partial<{ name: string; code: string; description: string; status: string; deadlineDate: Date }>) {
    return this.modelsService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить модель' })
  @ApiResponse({ status: 200, description: 'Модель удалена' })
  @ApiResponse({ status: 404, description: 'Модель не найдена' })
  async remove(@Param('id') id: string) {
    return this.modelsService.remove(id);
  }
}
