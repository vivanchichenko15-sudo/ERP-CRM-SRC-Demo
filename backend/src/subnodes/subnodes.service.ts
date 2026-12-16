import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SubnodesService {
  constructor(private prisma: PrismaService) {}

  async findAll(nodeId?: string) {
    const where = nodeId ? { nodeId } : {};
    
    return this.prisma.subnode.findMany({
      where,
      include: {
        node: {
          select: {
            id: true,
            name: true,
          },
        },
        items: {
          select: {
            id: true,
            decimalNumber: true,
            name: true,
            revision: true,
            itemType: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const subnode = await this.prisma.subnode.findUnique({
      where: { id },
      include: {
        node: {
          select: {
            id: true,
            name: true,
          },
        },
        items: true,
      },
    });

    if (!subnode) {
      throw new NotFoundException('Подсборка не найдена');
    }

    return subnode;
  }

  async create(data: { nodeId: string; plmCode: string; plmName: string }) {
    return this.prisma.subnode.create({
      data,
      include: {
        node: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async update(id: string, data: Partial<{ plmCode: string; plmName: string }>) {
    const subnode = await this.prisma.subnode.findUnique({
      where: { id },
    });

    if (!subnode) {
      throw new NotFoundException('Подсборка не найдена');
    }

    return this.prisma.subnode.update({
      where: { id },
      data,
      include: {
        node: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async remove(id: string) {
    const subnode = await this.prisma.subnode.findUnique({
      where: { id },
    });

    if (!subnode) {
      throw new NotFoundException('Подсборка не найдена');
    }

    return this.prisma.subnode.delete({
      where: { id },
    });
  }
}
