import type { CallHandler, NestInterceptor, ExecutionContext } from '@nestjs/common'
import { catchError, throwError, Observable } from 'rxjs'
import { Injectable, HttpException } from '@nestjs/common'
import { getHttpMessage } from '../helpers'
import { Exception, InternalServerErrorException } from '@exceptions'

@Injectable()
export class ExceptionInterceptor implements NestInterceptor {
  intercept(_: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      catchError((exception: unknown): Observable<never> => {
        if (exception instanceof Exception) {
          return throwError((): Exception => exception)
        }

        if (exception instanceof HttpException) {
          const status: number = exception.getStatus()

          return throwError(
            (): Exception =>
              new Exception({
                status,
                message: getHttpMessage(status),
                details: exception.message,
                exception: exception.name,
              }),
          )
        }

        return throwError((): Exception => new InternalServerErrorException(exception))
      }),
    )
  }
}
