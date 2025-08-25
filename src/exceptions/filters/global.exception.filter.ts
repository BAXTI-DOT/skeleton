import type { Response } from 'express'
import type { ArgumentsHost, ExceptionFilter } from '@nestjs/common'
import type { HttpArgumentsHost } from '@nestjs/common/interfaces'
import { Catch } from '@nestjs/common'
import { HttpStatus, HttpMessage } from '../enums'
import { Exception } from '@exceptions'

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost): Response {
    const express: HttpArgumentsHost = host.switchToHttp()
    const response: Response = express.getResponse<Response>()

    if (exception instanceof Exception) {
      const status: HttpStatus = exception.getStatus()

      if (status >= HttpStatus.INTERNAL_SERVER_ERROR) {
        return response.status(status).json({
          message: exception.getMessage(),
        })
      }

      return response.status(status).json({
        message: exception.getMessage(),
        details: exception.getDetails(),
      })
    }

    return response.status(exception?.status ?? HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: exception?.message ?? HttpMessage.INTERNAL_SERVER_ERROR,
    })
  }
}
