import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductsService {
  private products = [];

  findAll() {
    return this.products;
  }

  findOne(id: number) {
    return this.products.find(p => p.id === id);
  }

  create(dto: CreateProductDto) {
    const product = {
      id: Date.now(),
      ...dto,
    };
    this.products.push(product);
    return product;
  }

  update(id: number, dto: CreateProductDto) {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.products[index] = { id, ...dto };
      return this.products[index];
    }
    return null;
  }

  remove(id: number) {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      const removed = this.products.splice(index, 1);
      return removed[0];
    }
    return null;
  }
}