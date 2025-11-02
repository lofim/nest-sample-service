import { components } from 'src/generated/api';
import { z } from 'zod';

import { Todo } from '../todos.model';

export function toResponseDto(todo: Todo): TodoResponseDto {
  return {
    id: todo.id,
    description: todo.description,
    state: todo.state,
    createdAt: todo.createdAt.toISOString(),
    updatedAt: todo.updatedAt?.toISOString() ?? undefined,
  };
}

export const todoUpdateSchema = z.strictObject({
  description: z.string().trim().min(3).max(50).optional(),
  state: z.enum(['closed', 'open']).optional(),
});

export const todoCreateSchema = todoUpdateSchema
  .omit({ state: true })
  .required();

export type TodoCreateDto = components['schemas']['TodoCreateDto'];
export type TodoUpdateDto = components['schemas']['TodoUpdateDto'];
export type TodoResponseDto = components['schemas']['TodoResponseDto'];

// export type TodoCreateDto = Pick<Todo, 'description'>;
// export type TodoUpdateDto = Partial<Pick<Todo, 'description' | 'state'>>;
// export type TodoResponseDto = Omit<Todo, 'createdBy' | 'updatedBy'>;
// export type TodoCreateDto = z.infer<typeof todoCreateSchema>;
// export type TodoUpdateDto = z.infer<typeof todoUpdateSchema>;
