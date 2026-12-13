import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.product.create({
      data: {
        name: data.name,
        price: Number(data.price),
        category: data.category,
        stock: Number(data.stock ?? 0),
        description: data.description ?? null,
      },
    });
  }

  async findAll(category?: string) {
    return this.prisma.product.findMany({
      where: category
        ? { category: { equals: category, mode: 'insensitive' } }
        : undefined,
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id },
    });
    if (!product) {
      throw new NotFoundException(`Produk dengan ID ${id} tidak ditemukan`);
    }
    return product;
  }

  async update(id: number, data: any) {
    await this.findOne(id);
    return this.prisma.product.update({
      where: { id },
      data: {
        ...(data.name !== undefined && { name: data.name }),
        ...(data.price !== undefined && { price: Number(data.price) }),
        ...(data.category !== undefined && { category: data.category }),
        ...(data.stock !== undefined && { stock: Number(data.stock) }),
        ...(data.description !== undefined && { description: data.description }),
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.product.delete({
      where: { id },
    });
  }

  async getStats() {
    const totalProducts = await this.prisma.product.count();
    const aggregate = await this.prisma.product.aggregate({
      _sum: { stock: true },
      _avg: { price: true },
    });

    return {
      totalProducts,
      totalStock: aggregate._sum.stock ?? 0,
      averagePrice: Math.round(aggregate._avg.price ?? 0),
    };
  }
}