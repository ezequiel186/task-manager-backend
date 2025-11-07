import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
  ) {}

  create(createTaskDto: CreateTaskDto, userId: number) {
    const taskData: any = {
      ...createTaskDto,
      user: { id: userId },
    };

    if (createTaskDto.categoryId) {
      taskData.category = { id: createTaskDto.categoryId };
    }

    const task = this.taskRepository.create(taskData);
    return this.taskRepository.save(task);
  }

  findAll(userId: number) {
    return this.taskRepository.find({
      where: { user: { id: userId } },
      relations: ['category'],
    });
  }

  async findOne(id: number, userId: number) {
    const task = await this.taskRepository.findOne({
      where: { id, user: { id: userId } },
      relations: ['category'],
    });

    if (!task) {
      throw new NotFoundException(`Tarea con ID ${id} no encontrada`);
    }

    return task;
  }

  async update(id: number, updateTaskDto: UpdateTaskDto, userId: number) {
    const task = await this.findOne(id, userId);
    
    Object.assign(task, updateTaskDto);
    
    if (updateTaskDto.categoryId !== undefined) {
      task.category = updateTaskDto.categoryId 
        ? ({ id: updateTaskDto.categoryId } as any)
        : null;
    }
    
    return this.taskRepository.save(task);
  }

  async remove(id: number, userId: number) {
    const task = await this.findOne(id, userId);
    return this.taskRepository.remove(task);
  }

  async exportCSV(userId: number): Promise<string> {
    const tasks = await this.findAll(userId);
    
    let csv = 'Título,Descripción,Completada,Categoría\n';
    
    tasks.forEach(task => {
      const title = task.title.replace(/"/g, '""');
      const description = (task.description || '').replace(/"/g, '""');
      const completed = task.completed ? 'Sí' : 'No';
      const category = task.category?.name || 'Sin categoría';
      
      csv += `"${title}","${description}","${completed}","${category}"\n`;
    });
    
    return csv;
  }
}