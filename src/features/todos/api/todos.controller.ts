import { type UUID, randomUUID } from 'node:crypto';

import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

import { createDefaultTodo } from '../todos.model';
import { TodosService } from '../todos.service';
import {
  type TodoCreateDto,
  type TodoResponseDto,
  type TodoUpdateDto,
  toResponseDto,
} from './todos.dto';

// import { ZodValidationPipe } from 'src/common/pipes/zod-validation.pipe';

@Controller({ path: 'todos', version: '1' })
export class TodosController {
  private readonly userId: UUID = randomUUID();
  constructor(private readonly todosService: TodosService) {}

  @UseGuards(AuthGuard('jwt'))
  @Get()
  async list(): Promise<TodoResponseDto[]> {
    const todos = await this.todosService.listTodos();
    return todos.map(toResponseDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  // @UsePipes(new ZodValidationPipe(todoCreateSchema))
  async create(@Body() createDto: TodoCreateDto): Promise<TodoResponseDto> {
    const user = randomUUID();
    const todo = await this.todosService.createTodo(
      {
        ...createDefaultTodo(user),
        ...createDto,
      },
      user,
    );
    return toResponseDto(todo);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('/:id')
  async findById(
    @Param('id', ParseUUIDPipe) id: UUID,
  ): Promise<TodoResponseDto> {
    const todo = await this.todosService.findById(id);
    return toResponseDto(todo);
  }

  @UseGuards(AuthGuard('jwt'))
  @Put('/:id')
  // @UsePipes(new ZodValidationPipe(todoUpdateSchema))
  async update(
    @Param('id', ParseUUIDPipe) id: UUID,
    @Body() updateDto: TodoUpdateDto,
  ): Promise<TodoResponseDto> {
    const todo = await this.todosService.updateTodo(id, updateDto, this.userId);
    return toResponseDto(todo);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete('/:id')
  @HttpCode(204)
  async delete(@Param('id', ParseUUIDPipe) id: UUID): Promise<void> {
    return this.todosService.deleteTodo(id);
  }
}
