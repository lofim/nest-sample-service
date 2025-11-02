import { UUID } from 'node:crypto';

import { Injectable, Logger } from '@nestjs/common';

import { InvalidStateError } from 'src/common/errors/invalid-state.error';
import { ResourceNotFoundError } from 'src/common/errors/resource-not-found.error';
import config from 'src/config';

import { Todo } from './todos.model';
import { TodosRepository } from './todos.pg.repository';

@Injectable()
export class TodosService {
  constructor(private readonly todoRespository: TodosRepository) {}

  private logger = new Logger(TodosService.name);

  async listTodos(): Promise<Todo[]> {
    this.logger.debug(`Listing all todos... p:${config.database.port}`);
    return this.todoRespository.list();
  }

  async createTodo(create: Todo, user: UUID): Promise<Todo> {
    this.logger.debug(
      `Creating todo: ${JSON.stringify(create)}, by user: ${user}`,
    );
    const todo: Todo = {
      ...create,
      updatedAt: new Date(), // just for illustration we create a field we don't need
    };
    return this.todoRespository.create(todo, user);
  }

  async updateTodo(id: UUID, update: Partial<Todo>, user: UUID) {
    this.logger.debug(
      `Updating todo with id: ${id} for user: ${user}, with data: `,
      update,
    );

    const existingTodo = await this.todoRespository.findById(id);
    if (!existingTodo) {
      throw new ResourceNotFoundError(id);
    }

    if (existingTodo.state == 'closed') {
      throw new InvalidStateError('Referenced todo is already closed');
    }

    return this.todoRespository.update(id, update, user);
  }

  async findById(id: UUID): Promise<Todo> {
    this.logger.debug(`Fetching todo with id: ${id}`);
    const todo = await this.todoRespository.findById(id);
    if (!todo) {
      throw new ResourceNotFoundError(id);
    }
    return todo;
  }

  async deleteTodo(id: UUID): Promise<void> {
    this.logger.debug(`Deleting todo with id: ${id}`);
    await this.todoRespository.delete(id);
    return;
  }
}
