import { Test, TestingModule } from '@nestjs/testing';

import { TodosRepository } from './todos.pg.repository';
import { TodosRepository as InMemTodosRepository } from './todos.repository';
import { TodosService } from './todos.service';

describe('TodosService', () => {
  let service: TodosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TodosService, TodosRepository],
    })
      .overrideProvider(TodosRepository)
      .useClass(InMemTodosRepository)
      .compile();

    service = module.get<TodosService>(TodosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
