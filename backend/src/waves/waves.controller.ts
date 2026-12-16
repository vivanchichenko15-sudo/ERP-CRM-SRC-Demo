import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { WavesService } from './waves.service';

@ApiTags('waves')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('waves')
export class WavesController {
  constructor(private wavesService: WavesService) {}

  @Get()
  @ApiOperation({ summary: 'Получить все волны' })
  @ApiQuery({ name: 'modelId', required: false, description: 'Фильтр по модели' })
  @ApiResponse({ status: 200, description: 'Список волн' })
  async findAll(@Query('modelId') modelId?: string) {
    return this.wavesService.findAll(modelId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить волну по ID' })
  @ApiResponse({ status: 200, description: 'Волна' })
  @ApiResponse({ status: 404, description: 'Волна не найдена' })
  async findOne(@Param('id') id: string) {
    return this.wavesService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать новую волну' })
  @ApiResponse({ status: 201, description: 'Волна создана' })
  @ApiResponse({ status: 400, description: 'Невалидные данные' })
  async create(@Body() data: { modelId: string; waveNumber: number; instancesCount: number; status?: string }) {
    return this.wavesService.create(data);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Обновить волну' })
  @ApiResponse({ status: 200, description: 'Волна обновлена' })
  @ApiResponse({ status: 404, description: 'Волна не найдена' })
  async update(@Param('id') id: string, @Body() data: Partial<{ instancesCount: number; status: string }>) {
    return this.wavesService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить волну' })
  @ApiResponse({ status: 200, description: 'Волна удалена' })
  @ApiResponse({ status: 404, description: 'Волна не найдена' })
  async remove(@Param('id') id: string) {
    return this.wavesService.remove(id);
  }
}
