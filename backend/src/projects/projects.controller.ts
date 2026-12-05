import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ProjectsService } from './projects.service';

@ApiTags('projects')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('projects')
export class ProjectsController {
  constructor(private projectsService: ProjectsService) {}

  @Get()
  @ApiOperation({ summary: 'Получить все проекты' })
  @ApiResponse({ status: 200, description: 'Список проектов' })
  async findAll() {
    return this.projectsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить проект по ID' })
  @ApiResponse({ status: 200, description: 'Проект' })
  async findOne(@Param('id') id: string) {
    return this.projectsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать проект' })
  @ApiResponse({ status: 201, description: 'Проект создан' })
  async create(@Body() data: { name: string; code: string; description?: string }) {
    return this.projectsService.create(data);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Обновить проект' })
  @ApiResponse({ status: 200, description: 'Проект обновлен' })
  async update(
    @Param('id') id: string,
    @Body() data: Partial<{ name: string; code: string; description: string; status: string }>
  ) {
    return this.projectsService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить проект' })
  @ApiResponse({ status: 200, description: 'Проект удален' })
  async remove(@Param('id') id: string) {
    return this.projectsService.remove(id);
  }
}
