import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Task } from '../schemas/task.schema';
import { CreateTaskDto, FilterTaskDto, UpdateTaskDto } from '../dtos';


@Injectable()
export class TasksService {
  constructor(@InjectModel(Task.name) private taskModel: Model<Task>) {}

  async create(createTaskDto: CreateTaskDto, userId: string) {
    try {
      const newTask = await this.taskModel.create({
        ...createTaskDto,
        userId: new Types.ObjectId(userId),
      });
      return newTask;
    } catch (error) {
      throw new BadRequestException('Error creating task');
    }
  }

  async findAll(userId: string, filterDto: FilterTaskDto) {
    const { status, limit = 10, offset = 0 } = filterDto;
    
    const query: any = { userId: new Types.ObjectId(userId) };
    
    if (status) {
      query.status = status;
    }

    return this.taskModel.find(query)
      .limit(limit)
      .skip(offset)
      .sort({ createdAt: -1 });
  }

  async findOne(id: string, userId: string) {
    if (!Types.ObjectId.isValid(id)) throw new BadRequestException('Invalid Task ID');

    const task = await this.taskModel.findOne({ 
      _id: id, 
      userId: new Types.ObjectId(userId) 
    });

    if (!task) throw new NotFoundException(`Task with ID ${id} not found`);
    
    return task;
  }

  async update(id: string, updateTaskDto: UpdateTaskDto, userId: string) {
    if (!Types.ObjectId.isValid(id)) throw new BadRequestException('Invalid Task ID');

    const updatedTask = await this.taskModel.findOneAndUpdate(
      { _id: id, userId: new Types.ObjectId(userId) },
      updateTaskDto,
      { new: true } 
    );

    if (!updatedTask) throw new NotFoundException(`Task with ID ${id} not found`);
    
    return updatedTask;
  }

  async remove(id: string, userId: string) {
    if (!Types.ObjectId.isValid(id)) throw new BadRequestException('Invalid Task ID');

    const result = await this.taskModel.deleteOne({ 
      _id: id, 
      userId: new Types.ObjectId(userId) 
    });

    if (result.deletedCount === 0) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }

    return { message: 'Task deleted successfully' };
  }
}