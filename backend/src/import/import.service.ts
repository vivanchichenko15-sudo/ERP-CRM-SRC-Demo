import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as ExcelJS from 'exceljs';

interface NXItem {
  decimalNumber: string;
  name: string;
  revision: number;
  material?: string;
  finish?: string;
  weight?: number;
  length?: number;
  width?: number;
  height?: number;
  quantity: number;
  isAssembly: boolean;
  parentAssembly?: string;
}

@Injectable()
export class ImportService {
  constructor(private prisma: PrismaService) {}

  async importFromExcel(projectId: string, fileBuffer: Buffer) {
    try {
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(fileBuffer as any);

      const worksheet = workbook.worksheets[0];
      if (!worksheet) {
        throw new BadRequestException('Файл не содержит листов');
      }

      // Парсинг структуры (зависит от формата NX)
      const items = await this.parseNXStructure(worksheet);

      // Создание ревизии
      const lastRevision = await this.prisma.revision.findFirst({
        where: { projectId },
        orderBy: { revisionNumber: 'desc' },
      });

      const newRevisionNumber = (lastRevision?.revisionNumber || 0) + 1;

      const revision = await this.prisma.revision.create({
        data: {
          projectId,
          revisionNumber: newRevisionNumber,
          specFileName: 'import.xlsx',
          isActive: true,
        },
      });

      // Деактивировать предыдущие ревизии
      if (lastRevision) {
        await this.prisma.revision.update({
          where: { id: lastRevision.id },
          data: { isActive: false },
        });
      }

      // Создание элементов
      const createdItems: any[] = [];
      for (const item of items) {
        const createdItem = await this.prisma.item.create({
          data: {
            revisionId: revision.id,
            decimalNumber: item.decimalNumber,
            name: item.name,
            revision: item.revision,
            material: item.material,
            finish: item.finish,
            weight: item.weight,
            length: item.length,
            width: item.width,
            height: item.height,
            isAssembly: item.isAssembly,
            itemType: item.isAssembly ? 'assembly' : 'detail',
          },
        });
        createdItems.push(createdItem);
      }

      return {
        revision,
        itemsCount: createdItems.length,
        assemblies: items.filter(i => i.isAssembly).length,
        details: items.filter(i => !i.isAssembly).length,
      };
    } catch (error) {
      throw new BadRequestException(`Ошибка импорта: ${error.message}`);
    }
  }

  private async parseNXStructure(worksheet: ExcelJS.Worksheet): Promise<NXItem[]> {
    const items: NXItem[] = [];
    const assemblies = new Map<string, number>(); // decimalNumber -> quantity

    // Пропустить заголовок
    const startRow = 2;

    for (let i = startRow; i <= worksheet.rowCount; i++) {
      const row = worksheet.getRow(i);
      
      // Определить уровень вложенности (по отступам или другим признакам)
      const level = this.detectLevel(row);
      
      // Извлечь данные
      const decimalNumber = this.getCellText(row, 1); // Колонка A
      const name = this.getCellText(row, 2); // Колонка B
      const quantity = this.getCellNumber(row, 3) || 1; // Колонка C
      
      if (!decimalNumber || !name) continue;

      const isAssembly = level === 0 || this.isAssemblyRow(row);

      if (isAssembly) {
        assemblies.set(decimalNumber, quantity);
      }

      items.push({
        decimalNumber,
        name,
        revision: 0,
        quantity,
        isAssembly,
      });
    }

    // Раскрыть сборки (умножить количество деталей на количество сборок)
    return this.expandAssemblies(items, assemblies);
  }

  private detectLevel(row: ExcelJS.Row): number {
    // Определить уровень по отступам или другим признакам
    // Это зависит от формата выгрузки NX
    const firstCell = row.getCell(1);
    const indent = firstCell.style?.alignment?.indent || 0;
    return indent;
  }

  private isAssemblyRow(row: ExcelJS.Row): boolean {
    // Определить, является ли строка сборочной единицей
    // Это зависит от формата выгрузки NX
    const typeCell = this.getCellText(row, 4); // Колонка D (если есть)
    return typeCell?.toLowerCase().includes('сбор') || typeCell?.toLowerCase().includes('assembly');
  }

  private getCellText(row: ExcelJS.Row, col: number): string {
    const cell = row.getCell(col);
    return cell.text?.trim() || '';
  }

  private getCellNumber(row: ExcelJS.Row, col: number): number {
    const cell = row.getCell(col);
    const value = cell.value;
    if (typeof value === 'number') return value;
    if (typeof value === 'string') {
      const parsed = parseFloat(value);
      return isNaN(parsed) ? 0 : parsed;
    }
    return 0;
  }

  private expandAssemblies(items: NXItem[], assemblies: Map<string, number>): NXItem[] {
    // Упростить: вернуть все элементы как есть
    // В реальной реализации нужно раскрыть сборки и умножить количества
    return items.filter(i => !i.isAssembly);
  }
}
