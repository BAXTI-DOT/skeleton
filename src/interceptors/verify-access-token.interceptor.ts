import type { Request } from 'express'
import type { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common'
import { Injectable } from '@nestjs/common'
import { JsonWebTokenError, TokenExpiredError, verify } from 'jsonwebtoken'
import { Observable } from 'rxjs'
import { jwtConfig } from '@configs'
import { UnauthorizedException } from '@exceptions'

@Injectable()
export class VerifyAccessTokenInterceptor implements NestInterceptor {
  constructor() {}
  intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> {
    const httpContext = context.switchToHttp()

    const request = httpContext.getRequest<Request>()

    const { authorization } = request.headers

    if (!authorization) {
      throw new UnauthorizedException('Provide authorization header')
    }

    const token = authorization.split(' ')[1]

    const secret = jwtConfig().secret

    verify(token, secret, (error, decoded) => {
      if (error instanceof TokenExpiredError) {
        throw new UnauthorizedException('Token expired')
      }

      if (error instanceof JsonWebTokenError) {
        throw new UnauthorizedException('Token invalid')
      }

      if (decoded) {
        if (request.method === 'POST' && request.body) {
          Object.assign(request.body, {
            userId: decoded.sub,
          })
        }

        if (request.method === 'GET' && request.query) {
          Object.assign(request.query, {
            userId: decoded.sub,
          })
        }
      }
    })

    return next.handle()
  }
}
