import { HttpStatus, HttpMessage } from '../enums'

export const getHttpMessage = (status: HttpStatus): string => {
  switch (status) {
    case HttpStatus.OK:
      return HttpMessage.OK
    case HttpStatus.CREATED:
      return HttpMessage.CREATED
    case HttpStatus.ACCEPTED:
      return HttpMessage.ACCEPTED
    case HttpStatus.NO_CONTENT:
      return HttpMessage.NO_CONTENT
    case HttpStatus.BAD_REQUEST:
      return HttpMessage.BAD_REQUEST
    case HttpStatus.UNAUTHORIZED:
      return HttpMessage.UNAUTHORIZED
    case HttpStatus.FORBIDDEN:
      return HttpMessage.FORBIDDEN
    case HttpStatus.NOT_FOUND:
      return HttpMessage.NOT_FOUND
    case HttpStatus.REQUEST_TIMEOUT:
      return HttpMessage.REQUEST_TIMEOUT
    case HttpStatus.UNPROCESSABLE_ENTITY:
      return HttpMessage.UNPROCESSABLE_ENTITY
    default:
      return HttpMessage.INTERNAL_SERVER_ERROR
  }
}
