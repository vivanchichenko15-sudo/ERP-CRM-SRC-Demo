import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { ItemsService } from './items.service';

@ApiTags('items')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('items')
export class ItemsController {
  constructor(private itemsService: ItemsService) {}

  @Get()
  @ApiOperation({ summary: 'Получить все элементы' })
  @ApiQuery({ name: 'subnodeId', required: false, description: 'Фильтр по подсборке' })
  @ApiResponse({ status: 200, description: 'Список элементов' })
  async findAll(@Query('subnodeId') subnodeId?: string) {
    return this.itemsService.findAll(subnodeId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить элемент по ID' })
  @ApiResponse({ status: 200, description: 'Элемент' })
  @ApiResponse({ status: 404, description: 'Элемент не найден' })
  async findOne(@Param('id') id: string) {
    return this.itemsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать новый элемент' })
  @ApiResponse({ status: 201, description: 'Элемент создан' })
  @ApiResponse({ status: 400, description: 'Невалидные данные' })
  async create(@Body() data: { subnodeId: string; decimalNumber: string; name: string; revision?: string; material?: string; finish?: string; quantityPerInstance?: number; quantityPerNode?: number; itemType?: string; status?: string }) {
    return this.itemsService.create(data);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Обновить элемент' })
  @ApiResponse({ status: 200, description: 'Элемент обновлен' })
  @ApiResponse({ status: 404, description: 'Элемент не найден' })
  async update(@Param('id') id: string, @Body() data: Partial<{ decimalNumber: string; name: string; revision: string; material: string; finish: string; quantityPerInstance: number; quantityPerNode: number; itemType: string; status: string }>) {
    return this.itemsService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить элемент' })
  @ApiResponse({ status: 200, description: 'Элемент удален' })
  @ApiResponse({ status: 404, description: 'Элемент не найден' })
  async remove(@Param('id') id: string) {
    return this.itemsService.remove(id);
  }
}
