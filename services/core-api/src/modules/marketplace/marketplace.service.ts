import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class MarketplaceService {
  constructor(private prisma: PrismaService) {}

  async getProducts(filter: any = {}) {
    return await this.prisma.marketplace_products.findMany({
      where: filter,
      orderBy: { created_at: 'desc' },
    });
  }

  async getProductById(id: string) {
    return await this.prisma.marketplace_products.findUnique({
      where: { id },
    });
  }
}
