import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WavesService {
  constructor(private prisma: PrismaService) {}

  async findAll(modelId?: string) {
    const where = modelId ? { modelId } : {};
    
    return this.prisma.wave.findMany({
      where,
      include: {
        model: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },
        quotations: {
          select: {
            id: true,
            quotationNumber: true,
            status: true,
          },
        },
        purchaseOrders: {
          select: {
            id: true,
            orderNumber: true,
            procurementStatus: true,
          },
        },
      },
      orderBy: [{ modelId: 'asc' }, { waveNumber: 'asc' }],
    });
  }

  async findOne(id: string) {
    const wave = await this.prisma.wave.findUnique({
      where: { id },
      include: {
        model: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },
        quotations: true,
        purchaseOrders: {
          include: {
            batches: {
              include: {
                items: true,
              },
            },
          },
        },
      },
    });

    if (!wave) {
      throw new NotFoundException('Волна не найдена');
    }

    return wave;
  }

  async create(data: { modelId: string; waveNumber: number; instancesCount: number; status?: string }) {
    return this.prisma.wave.create({
      data,
      include: {
        model: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },
      },
    });
  }

  async update(id: string, data: Partial<{ instancesCount: number; status: string }>) {
    const wave = await this.prisma.wave.findUnique({
      where: { id },
    });

    if (!wave) {
      throw new NotFoundException('Волна не найдена');
    }

    return this.prisma.wave.update({
      where: { id },
      data,
      include: {
        model: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },
      },
    });
  }

  async remove(id: string) {
    const wave = await this.prisma.wave.findUnique({
      where: { id },
    });

    if (!wave) {
      throw new NotFoundException('Волна не найдена');
    }

    return this.prisma.wave.delete({
      where: { id },
    });
  }
}
