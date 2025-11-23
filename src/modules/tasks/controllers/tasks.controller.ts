import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { Auth, GetUser } from '../../auth/decorators';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { TasksService } from '../services/tasks.service';
import { CreateTaskDto, FilterTaskDto, UpdateTaskDto } from '../dtos';

@ApiTags('Tasks')
@Auth()
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new task' })
  create(
    @Body() createTaskDto: CreateTaskDto,
    @GetUser('_id') userId: string // Obtenemos solo el ID del usuario logueado
  ) {
    return this.tasksService.create(createTaskDto, userId);
  }

  @Get()
  @ApiOperation({ summary: 'Get all tasks (with optional filter)' })
  findAll(
    @GetUser('_id') userId: string,
    @Query() filterDto: FilterTaskDto
  ) {
    return this.tasksService.findAll(userId, filterDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single task by ID' })
  findOne(
    @Param('id') id: string,
    @GetUser('_id') userId: string
  ) {
    return this.tasksService.findOne(id, userId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a task' })
  update(
    @Param('id') id: string,
    @Body() updateTaskDto: UpdateTaskDto,
    @GetUser('_id') userId: string
  ) {
    return this.tasksService.update(id, updateTaskDto, userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a task' })
  remove(
    @Param('id') id: string,
    @GetUser('_id') userId: string
  ) {
    return this.tasksService.remove(id, userId);
  }
}