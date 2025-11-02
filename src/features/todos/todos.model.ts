import { UUID, randomUUID } from 'node:crypto';

export interface Todo {
  id: UUID;
  description: string;
  state: 'open' | 'closed';
  createdAt: Date;
  createdBy: UUID;
  updatedAt?: Date | null;
  updatedBy?: UUID | null;
}

export function createDefaultTodo(user: UUID): Todo {
  return {
    id: randomUUID(),
    description: 'Empty',
    state: 'open',
    createdAt: new Date(),
    createdBy: user,
  };
}
