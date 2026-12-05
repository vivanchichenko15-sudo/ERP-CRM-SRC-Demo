import { Controller, Post, Param, UploadedFile, UseInterceptors, UseGuards } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { ImportService } from './import.service';

@ApiTags('import')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('import')
export class ImportController {
  constructor(private importService: ImportService) {}

  @Post('nx/:projectId')
  @UseInterceptors(FileInterceptor('file'))
  @ApiOperation({ summary: 'Импорт спецификации из NX (Excel)' })
  @ApiConsumes('multipart/form-data')
  @ApiResponse({ status: 201, description: 'Спецификация импортирована' })
  async importFromNX(
    @Param('projectId') projectId: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new Error('Файл не загружен');
    }

    return this.importService.importFromExcel(projectId, file.buffer);
  }
}
