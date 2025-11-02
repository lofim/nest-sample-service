import { Module } from '@nestjs/common';

import { TodosController } from './api/todos.controller';
import { TodosRepository } from './todos.pg.repository';
import { TodosService } from './todos.service';

@Module({
  imports: [],
  controllers: [TodosController],
  providers: [TodosService, TodosController, TodosRepository],
})
export class TodosModule {}
