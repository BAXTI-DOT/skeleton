import type { ValidationError, ValidationPipeOptions } from '@nestjs/common'
import { Injectable, HttpStatus, ValidationPipe as BaseValidationPipe } from '@nestjs/common'
import { parseNestedErrors } from './parse-nested-errors.helper'
import { UnprocessableEntityException } from '@exceptions'

@Injectable()
export class ValidationPipe extends BaseValidationPipe {
  constructor(options?: ValidationPipeOptions) {
    super({
      exceptionFactory: (errors: ValidationError[]): UnprocessableEntityException => {
        return new UnprocessableEntityException(parseNestedErrors(errors))
      },
      errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
      ...options,
    })
  }
}
