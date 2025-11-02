import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';

import { Response } from 'express';

import { InvalidStateError } from '../errors/invalid-state.error';
import { ResourceNotFoundError } from '../errors/resource-not-found.error';

@Catch(ResourceNotFoundError, InvalidStateError)
export class GenericErrorFilter implements ExceptionFilter {
  catch(error: Error, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const status = errorToStatusCode(error);
    const response = ctx.getResponse<Response>();

    response.status(status).json({ status, message: error.message });
  }
}

function errorToStatusCode(error: Error): number {
  if (error instanceof ResourceNotFoundError) {
    return HttpStatus.NOT_FOUND;
  }

  if (error instanceof InvalidStateError) {
    return HttpStatus.BAD_REQUEST;
  }

  return HttpStatus.INTERNAL_SERVER_ERROR;
}
