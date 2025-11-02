import { UUID, randomUUID } from 'node:crypto';

import { Injectable } from '@nestjs/common';

import { Todo, createDefaultTodo } from './todos.model';

@Injectable()
export class TodosRepository {
  private todos: Map<UUID, Todo> = new Map();

  create(create: Todo, user: UUID): Todo {
    const todo: Todo = {
      ...create,
      state: 'open',
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: user,
      updatedBy: null,
      id: randomUUID(),
    };

    this.todos.set(todo.id, todo);

    return todo;
  }

  list(): Todo[] {
    return Array.from(this.todos.values());
  }

  findById(id: UUID): Todo | undefined {
    return this.todos.get(id);
  }

  update(id: UUID, update: Partial<Todo>, user: UUID) {
    const todo = this.todos.get(id) ?? createDefaultTodo(user);

    const updatedTodo: Todo = {
      ...todo,
      ...update,
      id,
      updatedBy: user,
      updatedAt: new Date(),
    };

    this.todos.delete(id);
    this.todos.set(id, updatedTodo);

    return updatedTodo;
  }

  delete(id: UUID) {
    return this.todos.delete(id);
  }
}
