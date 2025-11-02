export class ResourceNotFoundError extends Error {
  constructor(id: string, cause?: Error) {
    super(`Referenced resource not found: ${id}`, { cause });
  }
}
