import { Controller, Get, Query, Param } from '@nestjs/common';
import { MarketplaceService } from './marketplace.service';

@Controller('marketplace')
export class MarketplaceController {
  constructor(private marketplaceService: MarketplaceService) {}

  @Get('products')
  async getProducts(@Query('category') category?: string) {
    const filter = category ? { category } : {};
    const products = await this.marketplaceService.getProducts(filter);
    return { success: true, data: products };
  }

  @Get('products/:id')
  async getProduct(@Param('id') id: string) {
    const product = await this.marketplaceService.getProductById(id);
    return { success: true, data: product };
  }
}
