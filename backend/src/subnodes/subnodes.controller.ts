import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { SubnodesService } from './subnodes.service';

@ApiTags('subnodes')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('subnodes')
export class SubnodesController {
  constructor(private subnodesService: SubnodesService) {}

  @Get()
  @ApiOperation({ summary: 'Получить все подсборки' })
  @ApiQuery({ name: 'nodeId', required: false, description: 'Фильтр по узлу' })
  @ApiResponse({ status: 200, description: 'Список подсборок' })
  async findAll(@Query('nodeId') nodeId?: string) {
    return this.subnodesService.findAll(nodeId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить подсборку по ID' })
  @ApiResponse({ status: 200, description: 'Подсборка' })
  @ApiResponse({ status: 404, description: 'Подсборка не найдена' })
  async findOne(@Param('id') id: string) {
    return this.subnodesService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать новую подсборку' })
  @ApiResponse({ status: 201, description: 'Подсборка создана' })
  @ApiResponse({ status: 400, description: 'Невалидные данные' })
  async create(@Body() data: { nodeId: string; plmCode: string; plmName: string }) {
    return this.subnodesService.create(data);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Обновить подсборку' })
  @ApiResponse({ status: 200, description: 'Подсборка обновлена' })
  @ApiResponse({ status: 404, description: 'Подсборка не найдена' })
  async update(@Param('id') id: string, @Body() data: Partial<{ plmCode: string; plmName: string }>) {
    return this.subnodesService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить подсборку' })
  @ApiResponse({ status: 200, description: 'Подсборка удалена' })
  @ApiResponse({ status: 404, description: 'Подсборка не найдена' })
  async remove(@Param('id') id: string) {
    return this.subnodesService.remove(id);
  }
}
