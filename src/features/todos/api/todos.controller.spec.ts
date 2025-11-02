import { Test, TestingModule } from '@nestjs/testing';

import { TodosRepository } from '../todos.pg.repository';
import { TodosRepository as InMemTodosRepository } from '../todos.repository';
import { TodosService } from '../todos.service';
import { TodosController } from './todos.controller';

describe('TodosController', () => {
  let controller: TodosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TodosController],
      providers: [TodosService, TodosController, TodosRepository],
    })
      .overrideProvider(TodosRepository)
      .useClass(InMemTodosRepository)
      .compile();

    controller = module.get<TodosController>(TodosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
