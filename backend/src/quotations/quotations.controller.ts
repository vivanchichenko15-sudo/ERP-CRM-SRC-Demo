import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { QuotationsService } from './quotations.service';

@ApiTags('quotations')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('quotations')
export class QuotationsController {
  constructor(private quotationsService: QuotationsService) {}

  @Get()
  @ApiOperation({ summary: 'Получить все КП' })
  @ApiQuery({ name: 'supplierId', required: false })
  async findAll(@Query('supplierId') supplierId?: string) {
    return this.quotationsService.findAll(supplierId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить КП по ID' })
  async findOne(@Param('id') id: string) {
    return this.quotationsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать КП' })
  async create(@Body() data: any) {
    return this.quotationsService.create(data);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Обновить КП' })
  async update(@Param('id') id: string, @Body() data: any) {
    return this.quotationsService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить КП' })
  async remove(@Param('id') id: string) {
    return this.quotationsService.remove(id);
  }
}
