import { Injectable } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
  private categories = [];

  findAll() {
    return this.categories;
  }

  findOne(id: number) {
    return this.categories.find(c => c.id === id);
  }

  create(dto: CreateCategoryDto) {
    const category = {
      id: Date.now(),
      ...dto,
    };
    this.categories.push(category);
    return category;
  }

  update(id: number, dto: CreateCategoryDto) {
    const index = this.categories.findIndex(c => c.id === id);
    if (index !== -1) {
      this.categories[index] = { id, ...dto };
      return this.categories[index];
    }
    return null;
  }

  remove(id: number) {
    const index = this.categories.findIndex(c => c.id === id);
    if (index !== -1) {
      const removed = this.categories.splice(index, 1);
      return removed[0];
    }
    return null;
  }
}