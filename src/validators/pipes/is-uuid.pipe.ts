import { Injectable, ParseUUIDPipe } from '@nestjs/common'
import { HttpStatus } from '@nestjs/common'
import { UnprocessableEntityException } from '@exceptions'

@Injectable()
export class IsUuidPipe extends ParseUUIDPipe {
  constructor() {
    super({
      version: '4',
      errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
      exceptionFactory(): never {
        throw new UnprocessableEntityException({
          uuid: ['Provide valid uuid'],
        })
      },
    })
  }
}
