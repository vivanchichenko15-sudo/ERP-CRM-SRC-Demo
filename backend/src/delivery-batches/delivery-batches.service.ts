import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DeliveryBatchesService {
  constructor(private prisma: PrismaService) {}

  async findAll(purchaseOrderId?: string) {
    const where = purchaseOrderId ? { purchaseOrderId } : {};
    
    return this.prisma.deliveryBatch.findMany({
      where,
      include: {
        purchaseOrder: {
          select: {
            id: true,
            orderNumber: true,
          },
        },
        items: {
          include: {
            item: {
              select: {
                id: true,
                decimalNumber: true,
                name: true,
              },
            },
          },
        },
      },
      orderBy: [{ purchaseOrderId: 'asc' }, { batchNumber: 'asc' }],
    });
  }

  async findOne(id: string) {
    const batch = await this.prisma.deliveryBatch.findUnique({
      where: { id },
      include: {
        purchaseOrder: {
          select: {
            id: true,
            orderNumber: true,
          },
        },
        items: {
          include: {
            item: true,
          },
        },
      },
    });

    if (!batch) {
      throw new NotFoundException('Батч не найден');
    }

    return batch;
  }

  async create(data: { purchaseOrderId: string; batchNumber: number; batchDate?: Date; status?: string; trackingNumber?: string; totalItems?: number; notes?: string }) {
    return this.prisma.deliveryBatch.create({
      data,
      include: {
        purchaseOrder: {
          select: {
            id: true,
            orderNumber: true,
          },
        },
      },
    });
  }

  async update(id: string, data: Partial<{ batchDate: Date; status: string; trackingNumber: string; totalItems: number; receivedItems: number; notes: string }>) {
    const batch = await this.prisma.deliveryBatch.findUnique({
      where: { id },
    });

    if (!batch) {
      throw new NotFoundException('Батч не найден');
    }

    return this.prisma.deliveryBatch.update({
      where: { id },
      data,
      include: {
        purchaseOrder: {
          select: {
            id: true,
            orderNumber: true,
          },
        },
      },
    });
  }

  async remove(id: string) {
    const batch = await this.prisma.deliveryBatch.findUnique({
      where: { id },
    });

    if (!batch) {
      throw new NotFoundException('Батч не найден');
    }

    return this.prisma.deliveryBatch.delete({
      where: { id },
    });
  }

  async addBatchItem(batchId: string, data: { itemId: string; quantityExpected: number; quantityReceived?: number; status?: string; receivedDate?: Date; notes?: string }) {
    const batch = await this.prisma.deliveryBatch.findUnique({
      where: { id: batchId },
    });

    if (!batch) {
      throw new NotFoundException('Батч не найден');
    }

    const batchItem = await this.prisma.batchItem.create({
      data: {
        batchId,
        ...data,
      },
      include: {
        item: true,
      },
    });

    // Обновляем счетчики батча
    await this.updateBatchCounters(batchId);

    return batchItem;
  }

  async updateBatchItem(batchItemId: string, data: Partial<{ quantityReceived: number; status: string; receivedDate: Date; notes: string }>) {
    const batchItem = await this.prisma.batchItem.findUnique({
      where: { id: batchItemId },
    });

    if (!batchItem) {
      throw new NotFoundException('Элемент батча не найден');
    }

    const updated = await this.prisma.batchItem.update({
      where: { id: batchItemId },
      data,
      include: {
        item: true,
      },
    });

    // Обновляем счетчики батча
    await this.updateBatchCounters(batchItem.batchId);

    return updated;
  }

  private async updateBatchCounters(batchId: string) {
    const batchItems = await this.prisma.batchItem.findMany({
      where: { batchId },
    });

    const totalItems = batchItems.length;
    const receivedItems = batchItems.filter(item => 
      item.status === 'received' || item.status === 'partial'
    ).length;

    await this.prisma.deliveryBatch.update({
      where: { id: batchId },
      data: { 
        totalItems,
        receivedItems,
      },
    });
  }
}
