import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { DeliveryBatchesService } from './delivery-batches.service';

@ApiTags('delivery-batches')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('delivery-batches')
export class DeliveryBatchesController {
  constructor(private deliveryBatchesService: DeliveryBatchesService) {}

  @Get()
  @ApiOperation({ summary: 'Получить все батчи' })
  @ApiQuery({ name: 'purchaseOrderId', required: false, description: 'Фильтр по заказу' })
  @ApiResponse({ status: 200, description: 'Список батчей' })
  async findAll(@Query('purchaseOrderId') purchaseOrderId?: string) {
    return this.deliveryBatchesService.findAll(purchaseOrderId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить батч по ID' })
  @ApiResponse({ status: 200, description: 'Батч' })
  @ApiResponse({ status: 404, description: 'Батч не найден' })
  async findOne(@Param('id') id: string) {
    return this.deliveryBatchesService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать новый батч' })
  @ApiResponse({ status: 201, description: 'Батч создан' })
  @ApiResponse({ status: 400, description: 'Невалидные данные' })
  async create(@Body() data: { purchaseOrderId: string; batchNumber: number; batchDate?: Date; status?: string; trackingNumber?: string; totalItems?: number; notes?: string }) {
    return this.deliveryBatchesService.create(data);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Обновить батч' })
  @ApiResponse({ status: 200, description: 'Батч обновлен' })
  @ApiResponse({ status: 404, description: 'Батч не найден' })
  async update(@Param('id') id: string, @Body() data: Partial<{ batchDate: Date; status: string; trackingNumber: string; totalItems: number; receivedItems: number; notes: string }>) {
    return this.deliveryBatchesService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить батч' })
  @ApiResponse({ status: 200, description: 'Батч удален' })
  @ApiResponse({ status: 404, description: 'Батч не найден' })
  async remove(@Param('id') id: string) {
    return this.deliveryBatchesService.remove(id);
  }

  @Post(':id/items')
  @ApiOperation({ summary: 'Добавить элемент в батч' })
  @ApiResponse({ status: 201, description: 'Элемент добавлен' })
  @ApiResponse({ status: 404, description: 'Батч не найден' })
  async addBatchItem(
    @Param('id') id: string,
    @Body() data: { itemId: string; quantityExpected: number; quantityReceived?: number; status?: string; receivedDate?: Date; notes?: string }
  ) {
    return this.deliveryBatchesService.addBatchItem(id, data);
  }

  @Put('items/:itemId')
  @ApiOperation({ summary: 'Обновить элемент в батче' })
  @ApiResponse({ status: 200, description: 'Элемент обновлен' })
  @ApiResponse({ status: 404, description: 'Элемент не найден' })
  async updateBatchItem(
    @Param('itemId') itemId: string,
    @Body() data: Partial<{ quantityReceived: number; status: string; receivedDate: Date; notes: string }>
  ) {
    return this.deliveryBatchesService.updateBatchItem(itemId, data);
  }
}
