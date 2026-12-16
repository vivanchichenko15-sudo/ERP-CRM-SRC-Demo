import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ItemsService {
  constructor(private prisma: PrismaService) {}

  async findAll(subnodeId?: string) {
    const where = subnodeId ? { subnodeId } : {};
    
    return this.prisma.item.findMany({
      where,
      include: {
        subnode: {
          select: {
            id: true,
            plmCode: true,
            plmName: true,
            node: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        revisions: {
          orderBy: { changedAt: 'desc' },
          take: 5,
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const item = await this.prisma.item.findUnique({
      where: { id },
      include: {
        subnode: {
          select: {
            id: true,
            plmCode: true,
            plmName: true,
            node: {
              select: {
                id: true,
                name: true,
                model: {
                  select: {
                    id: true,
                    name: true,
                    code: true,
                  },
                },
              },
            },
          },
        },
        revisions: {
          orderBy: { changedAt: 'desc' },
        },
        quotationItems: {
          include: {
            quotation: {
              select: {
                id: true,
                quotationNumber: true,
                supplier: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
              },
            },
          },
        },
        purchaseOrderItems: {
          include: {
            purchaseOrder: {
              select: {
                id: true,
                orderNumber: true,
                procurementStatus: true,
              },
            },
          },
        },
        batchItems: {
          include: {
            batch: {
              select: {
                id: true,
                batchNumber: true,
                status: true,
                batchDate: true,
              },
            },
          },
        },
      },
    });

    if (!item) {
      throw new NotFoundException('Элемент не найден');
    }

    return item;
  }

  async create(data: { subnodeId: string; decimalNumber: string; name: string; revision?: string; material?: string; finish?: string; quantityPerInstance?: number; quantityPerNode?: number; itemType?: string; status?: string }) {
    return this.prisma.item.create({
      data,
      include: {
        subnode: {
          select: {
            id: true,
            plmCode: true,
            plmName: true,
          },
        },
      },
    });
  }

  async update(id: string, data: Partial<{ decimalNumber: string; name: string; revision: string; material: string; finish: string; quantityPerInstance: number; quantityPerNode: number; itemType: string; status: string }>) {
    const item = await this.prisma.item.findUnique({
      where: { id },
    });

    if (!item) {
      throw new NotFoundException('Элемент не найден');
    }

    // Если изменилась ревизия, создаем запись в истории
    if (data.revision && data.revision !== item.revision) {
      await this.prisma.itemRevision.create({
        data: {
          itemId: id,
          oldRevision: item.revision,
          newRevision: data.revision,
          changeType: 'changed',
        },
      });
    }

    return this.prisma.item.update({
      where: { id },
      data,
      include: {
        subnode: {
          select: {
            id: true,
            plmCode: true,
            plmName: true,
          },
        },
      },
    });
  }

  async remove(id: string) {
    const item = await this.prisma.item.findUnique({
      where: { id },
    });

    if (!item) {
      throw new NotFoundException('Элемент не найден');
    }

    return this.prisma.item.delete({
      where: { id },
    });
  }
}
