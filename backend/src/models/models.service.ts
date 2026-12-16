import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ModelsService {
  constructor(private prisma: PrismaService) {}

  async findAll(projectId?: string) {
    const where = projectId ? { projectId } : {};
    
    return this.prisma.model.findMany({
      where,
      include: {
        project: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },
        nodes: {
          select: {
            id: true,
            name: true,
          },
        },
        waves: {
          select: {
            id: true,
            waveNumber: true,
            instancesCount: true,
            status: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const model = await this.prisma.model.findUnique({
      where: { id },
      include: {
        project: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },
        nodes: {
          include: {
            subnodes: {
              include: {
                items: true,
              },
            },
          },
        },
        waves: true,
      },
    });

    if (!model) {
      throw new NotFoundException('Модель не найдена');
    }

    return model;
  }

  async create(data: { projectId: string; name: string; code: string; description?: string; deadlineDate?: Date }) {
    return this.prisma.model.create({
      data,
      include: {
        project: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },
      },
    });
  }

  async update(id: string, data: Partial<{ name: string; code: string; description: string; status: string; deadlineDate: Date }>) {
    const model = await this.prisma.model.findUnique({
      where: { id },
    });

    if (!model) {
      throw new NotFoundException('Модель не найдена');
    }

    return this.prisma.model.update({
      where: { id },
      data,
      include: {
        project: {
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
    const model = await this.prisma.model.findUnique({
      where: { id },
    });

    if (!model) {
      throw new NotFoundException('Модель не найдена');
    }

    return this.prisma.model.delete({
      where: { id },
    });
  }
}
