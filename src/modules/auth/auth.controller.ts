import { Body, Controller, Post, HttpCode } from '@nestjs/common'
import { ApiTags, ApiBody, ApiResponse } from '@nestjs/swagger'
import { HttpStatus, HttpMessage } from '@exceptions'
import { InternalServerErrorDto, ConflictDto } from '@dtos'
import {
  ChangePasswordRequestDto,
  ChangePasswordResponseDto,
  LoginRequestDto,
  LoginResponseDto,
  SendVerifyCodeRequesDto,
  SendVerifyCodeResponseDto,
  SignUpRequestDto,
  SignUpResponseDto,
  VerifyCodeRequestDto,
  VerifyCodeResponseDto,
} from './dtos'
import { AuthService } from './auth.service'

@ApiTags('Auth')
@Controller({
  path: 'auth',
  version: '1',
})
export class AuthController {
  readonly #_service: AuthService

  constructor(service: AuthService) {
    this.#_service = service
  }

  @Post('signup')
  @HttpCode(HttpStatus.OK)
  @ApiBody({
    type: SignUpRequestDto,
  })
  @ApiResponse({
    type: SignUpResponseDto,
    status: HttpStatus.OK,
    description: HttpMessage.OK,
  })
  @ApiResponse({
    type: ConflictDto,
    status: HttpStatus.CONFLICT,
    description: HttpMessage.CONFLICT,
  })
  @ApiResponse({
    type: InternalServerErrorDto,
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: HttpMessage.INTERNAL_SERVER_ERROR,
  })
  signUp(@Body() payload: SignUpRequestDto): Promise<SignUpResponseDto> {
    return this.#_service.signUp(payload)
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiBody({
    type: LoginRequestDto,
  })
  @ApiResponse({
    type: LoginResponseDto,
    status: HttpStatus.OK,
    description: HttpMessage.OK,
  })
  @ApiResponse({
    type: InternalServerErrorDto,
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: HttpMessage.INTERNAL_SERVER_ERROR,
  })
  login(@Body() payload: LoginRequestDto): Promise<LoginResponseDto> {
    return this.#_service.login(payload)
  }

  @Post('verify-code')
  @HttpCode(HttpStatus.OK)
  @ApiBody({
    type: VerifyCodeRequestDto,
  })
  @ApiResponse({
    type: VerifyCodeResponseDto,
    status: HttpStatus.OK,
    description: HttpMessage.OK,
  })
  @ApiResponse({
    type: InternalServerErrorDto,
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: HttpMessage.INTERNAL_SERVER_ERROR,
  })
  verifyCode(@Body() payload: VerifyCodeRequestDto): Promise<VerifyCodeResponseDto> {
    return this.#_service.verifyCode(payload)
  }

  @Post('send-verify-code')
  @HttpCode(HttpStatus.OK)
  @ApiBody({
    type: SendVerifyCodeRequesDto,
  })
  @ApiResponse({
    type: SendVerifyCodeResponseDto,
    status: HttpStatus.OK,
    description: HttpMessage.OK,
  })
  @ApiResponse({
    type: InternalServerErrorDto,
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: HttpMessage.INTERNAL_SERVER_ERROR,
  })
  sendVerifyCodeForRecoveryPassword(@Body() payload: SendVerifyCodeRequesDto): Promise<SendVerifyCodeResponseDto> {
    return this.#_service.sendVerifyCodeForRecoveryPassword(payload)
  }

  @Post('change-password')
  @HttpCode(HttpStatus.OK)
  @ApiBody({
    type: ChangePasswordRequestDto,
  })
  @ApiResponse({
    type: ChangePasswordResponseDto,
    status: HttpStatus.OK,
    description: HttpMessage.OK,
  })
  @ApiResponse({
    type: InternalServerErrorDto,
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: HttpMessage.INTERNAL_SERVER_ERROR,
  })
  changePassword(@Body() payload: ChangePasswordRequestDto): Promise<ChangePasswordResponseDto> {
    return this.#_service.changePassword(payload)
  }
}
