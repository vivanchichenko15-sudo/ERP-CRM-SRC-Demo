import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PurchaseOrdersService {
  constructor(private prisma: PrismaService) {}

  async findAll(waveId?: string) {
    const where = waveId ? { waveId } : {};
    return this.prisma.purchaseOrder.findMany({
      where,
      include: {
        wave: true,
        quotation: true,
        items: true,
        batches: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.purchaseOrder.findUnique({
      where: { id },
      include: {
        wave: true,
        quotation: true,
        items: {
          include: { item: true },
        },
        batches: {
          include: { items: true },
        },
      },
    });
  }

  async create(data: any) {
    return this.prisma.purchaseOrder.create({ data });
  }

  async update(id: string, data: any) {
    return this.prisma.purchaseOrder.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.purchaseOrder.delete({ where: { id } });
  }
}
