import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { RolesService } from './roles.service';

@ApiTags('roles')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('roles')
export class RolesController {
  constructor(private rolesService: RolesService) {}

  @Get()
  @ApiOperation({ summary: 'Получить все роли' })
  @ApiResponse({ status: 200, description: 'Список ролей' })
  async findAll() {
    return this.rolesService.findAll();
  }

  @Get('permissions')
  @ApiOperation({ summary: 'Получить все разрешения' })
  @ApiResponse({ status: 200, description: 'Список всех разрешений' })
  async getAllPermissions() {
    return this.rolesService.getAllPermissions();
  }

  @Get('matrix')
  @ApiOperation({ summary: 'Получить матрицу прав (роли × разрешения)' })
  @ApiResponse({ status: 200, description: 'Матрица прав' })
  async getPermissionsMatrix() {
    return this.rolesService.getPermissionsMatrix();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить роль по ID' })
  @ApiResponse({ status: 200, description: 'Роль' })
  @ApiResponse({ status: 404, description: 'Роль не найдена' })
  async findOne(@Param('id') id: string) {
    return this.rolesService.findOne(id);
  }
}
