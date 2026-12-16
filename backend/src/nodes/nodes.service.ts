import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NodesService {
  constructor(private prisma: PrismaService) {}

  async findAll(modelId?: string) {
    const where = modelId ? { modelId } : {};
    
    return this.prisma.node.findMany({
      where,
      include: {
        model: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },
        subnodes: {
          include: {
            _count: {
              select: { items: true },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const node = await this.prisma.node.findUnique({
      where: { id },
      include: {
        model: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },
        subnodes: {
          include: {
            items: true,
          },
        },
      },
    });

    if (!node) {
      throw new NotFoundException('Узел не найден');
    }

    return node;
  }

  async create(data: { modelId: string; name: string; description?: string }) {
    return this.prisma.node.create({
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

  async update(id: string, data: Partial<{ name: string; description: string }>) {
    const node = await this.prisma.node.findUnique({
      where: { id },
    });

    if (!node) {
      throw new NotFoundException('Узел не найден');
    }

    return this.prisma.node.update({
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
    const node = await this.prisma.node.findUnique({
      where: { id },
    });

    if (!node) {
      throw new NotFoundException('Узел не найден');
    }

    return this.prisma.node.delete({
      where: { id },
    });
  }
}
