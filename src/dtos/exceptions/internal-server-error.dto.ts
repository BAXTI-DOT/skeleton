import { ExceptionParams, HttpMessage } from '@exceptions'
import { ApiProperty } from '@nestjs/swagger'

export class InternalServerErrorDto implements Pick<ExceptionParams, 'message'> {
  @ApiProperty({
    example: HttpMessage.INTERNAL_SERVER_ERROR,
  })
  message: string
}
