import { UUID, randomUUID } from 'node:crypto';

import { Injectable } from '@nestjs/common';

import { KyselyService } from '@anchan828/nest-kysely';
import { DB } from 'src/generated/models';

import { Todo } from './todos.model';

@Injectable()
export class TodosRepository {
  constructor(private readonly kysely: KyselyService<DB>) {}

  async create(create: Todo, user: UUID): Promise<Todo> {
    const todo = await this.kysely.db
      .insertInto('todos')
      .values({ ...create, id: randomUUID(), createdBy: user })
      .returningAll()
      .executeTakeFirstOrThrow();

    return todo as Todo;
  }

  async list(): Promise<Todo[]> {
    const todos = await this.kysely.db
      .selectFrom('todos')
      .selectAll()
      .execute();
    return todos as Todo[];
  }

  async findById(id: UUID): Promise<Todo | undefined> {
    const todo = await this.kysely.db
      .selectFrom('todos')
      .selectAll()
      .where('id', '=', id)
      .executeTakeFirst();

    return todo as Todo | undefined;
  }

  async update(id: UUID, update: Partial<Todo>, user: UUID): Promise<Todo> {
    const todo = await this.kysely.db
      .updateTable('todos')
      .set({ ...update, updatedBy: user, updatedAt: new Date() })
      .where('id', '=', id)
      .returningAll()
      .executeTakeFirstOrThrow();

    return todo as Todo;
  }

  delete(id: UUID) {
    return this.kysely.db.deleteFrom('todos').where('id', '=', id).execute();
  }
}
