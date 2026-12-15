import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { SuppliersService } from './suppliers.service';

@ApiTags('suppliers')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('suppliers')
export class SuppliersController {
  constructor(private suppliersService: SuppliersService) {}

  @Get()
  @ApiOperation({ summary: 'Получить всех поставщиков' })
  async findAll() {
    return this.suppliersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить поставщика по ID' })
  async findOne(@Param('id') id: string) {
    return this.suppliersService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать поставщика' })
  async create(@Body() data: { name: string; contactPerson?: string; email?: string; phone?: string; address?: string; rating?: number; notes?: string }) {
    return this.suppliersService.create(data);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Обновить поставщика' })
  async update(@Param('id') id: string, @Body() data: Partial<{ name: string; contactPerson: string; email: string; phone: string; address: string; rating: number; notes: string }>) {
    return this.suppliersService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить поставщика' })
  async remove(@Param('id') id: string) {
    return this.suppliersService.remove(id);
  }
}
