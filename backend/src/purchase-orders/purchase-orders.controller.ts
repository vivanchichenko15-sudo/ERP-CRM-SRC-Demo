import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { PurchaseOrdersService } from './purchase-orders.service';

@ApiTags('purchase-orders')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('purchase-orders')
export class PurchaseOrdersController {
  constructor(private purchaseOrdersService: PurchaseOrdersService) {}

  @Get()
  @ApiOperation({ summary: 'Получить все заказы' })
  @ApiQuery({ name: 'waveId', required: false })
  async findAll(@Query('waveId') waveId?: string) {
    return this.purchaseOrdersService.findAll(waveId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить заказ по ID' })
  async findOne(@Param('id') id: string) {
    return this.purchaseOrdersService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать заказ' })
  async create(@Body() data: any) {
    return this.purchaseOrdersService.create(data);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Обновить заказ' })
  async update(@Param('id') id: string, @Body() data: any) {
    return this.purchaseOrdersService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить заказ' })
  async remove(@Param('id') id: string) {
    return this.purchaseOrdersService.remove(id);
  }
}
