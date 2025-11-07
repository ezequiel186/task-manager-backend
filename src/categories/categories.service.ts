import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  create(createCategoryDto: CreateCategoryDto, userId: number) {
    const category = this.categoryRepository.create({
      ...createCategoryDto,
      user: { id: userId },
    });
    return this.categoryRepository.save(category);
  }

  findAll(userId: number) {
    return this.categoryRepository.find({
      where: { user: { id: userId } },
    });
  }

  async findOne(id: number, userId: number) {
    const category = await this.categoryRepository.findOne({
      where: { id, user: { id: userId } },
    });
    
    if (!category) {
      throw new NotFoundException(`Categoría con ID ${id} no encontrada`);
    }
    
    return category;
  }

  async remove(id: number, userId: number) {
    const category = await this.findOne(id, userId);
    return this.categoryRepository.remove(category);
  }
}