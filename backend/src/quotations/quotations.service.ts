import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class QuotationsService {
  constructor(private prisma: PrismaService) {}

  async findAll(supplierId?: string) {
    const where = supplierId ? { supplierId } : {};
    return this.prisma.quotation.findMany({
      where,
      include: {
        supplier: true,
        items: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.quotation.findUnique({
      where: { id },
      include: {
        supplier: true,
        items: true,
      },
    });
  }

  async create(data: any) {
    return this.prisma.quotation.create({ data });
  }

  async update(id: string, data: any) {
    return this.prisma.quotation.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.quotation.delete({ where: { id } });
  }
}
