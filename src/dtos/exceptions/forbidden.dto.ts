import { ExceptionParams, HttpMessage } from '@exceptions'
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'

export class ForbiddenDto implements Pick<ExceptionParams, 'message' | 'details'> {
  @ApiProperty({
    example: HttpMessage.FORBIDDEN,
  })
  message: string

  @ApiPropertyOptional()
  details?: unknown
}
