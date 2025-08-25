import { Body, Controller, Get, Post, Patch, Delete, HttpCode, Param, Query, UseInterceptors } from '@nestjs/common'
import { ProductService } from './product.service'
import { ApiTags, ApiHeaders, ApiParam, ApiQuery, ApiBody, ApiResponse } from '@nestjs/swagger'
import { HttpStatus, HttpMessage } from '@exceptions'
import { ForbiddenDto, UnprocessableEntityDto, InternalServerErrorDto } from '@dtos'
import { VerifyAccessTokenInterceptor } from '@interceptors'
import { IsUuidPipe } from '@validators'
import {
  ProductFindOneRequestDto,
  ProductFindOneResponseDto,
  ProductSearchEntityResponseDto,
  ProductSearchRequestDto,
  ProductCreateRequestDto,
  ProductCreateResponseDto,
  ProductDeleteResponseDto,
  ProductUpdateRequestDto,
  ProductUpdateResponseDto,
} from './dtos'
import type {
  ProductFindOneResponse,
  ProductSearchResponse,
  ProductCreateResponse,
  ProductUpdateResponse,
  ProductDeleteResponse,
} from './interfaces'

@UseInterceptors(VerifyAccessTokenInterceptor)
@ApiTags('Product')
@ApiHeaders([
  {
    name: 'Authorization',
    required: true,
  },
])
@Controller({
  path: 'product',
  version: '1',
})
export class ProductController {
  readonly #_service: ProductService

  constructor(service: ProductService) {
    this.#_service = service
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiParam({
    name: 'id',
    type: ProductFindOneRequestDto,
  })
  @ApiResponse({
    type: ProductFindOneResponseDto,
    status: HttpStatus.OK,
    description: HttpMessage.OK,
  })
  @ApiResponse({
    type: ForbiddenDto,
    status: HttpStatus.FORBIDDEN,
    description: HttpMessage.FORBIDDEN,
  })
  @ApiResponse({
    type: UnprocessableEntityDto,
    status: HttpStatus.UNPROCESSABLE_ENTITY,
    description: HttpMessage.UNPROCESSABLE_ENTITY,
  })
  @ApiResponse({
    type: InternalServerErrorDto,
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: HttpMessage.INTERNAL_SERVER_ERROR,
  })
  productById(@Param('id', new IsUuidPipe()) payload: ProductFindOneRequestDto): Promise<ProductFindOneResponse> {
    return this.#_service.productById(payload)
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiQuery({
    name: 'query',
    type: ProductSearchRequestDto,
  })
  @ApiResponse({
    type: ProductSearchEntityResponseDto,
    status: HttpStatus.OK,
    description: HttpMessage.OK,
  })
  @ApiResponse({
    type: ForbiddenDto,
    status: HttpStatus.FORBIDDEN,
    description: HttpMessage.FORBIDDEN,
  })
  @ApiResponse({
    type: UnprocessableEntityDto,
    status: HttpStatus.UNPROCESSABLE_ENTITY,
    description: HttpMessage.UNPROCESSABLE_ENTITY,
  })
  @ApiResponse({
    type: InternalServerErrorDto,
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: HttpMessage.INTERNAL_SERVER_ERROR,
  })
  search(@Query() payload: ProductSearchRequestDto): Promise<ProductSearchResponse> {
    return this.#_service.search(payload)
  }

  @Post()
  @HttpCode(HttpStatus.OK)
  @ApiBody({
    type: ProductCreateRequestDto,
  })
  @ApiResponse({
    type: ProductCreateResponseDto,
    status: HttpStatus.OK,
    description: HttpMessage.OK,
  })
  @ApiResponse({
    type: ForbiddenDto,
    status: HttpStatus.FORBIDDEN,
    description: HttpMessage.FORBIDDEN,
  })
  @ApiResponse({
    type: UnprocessableEntityDto,
    status: HttpStatus.UNPROCESSABLE_ENTITY,
    description: HttpMessage.UNPROCESSABLE_ENTITY,
  })
  @ApiResponse({
    type: InternalServerErrorDto,
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: HttpMessage.INTERNAL_SERVER_ERROR,
  })
  create(@Body() payload: ProductCreateRequestDto): Promise<ProductCreateResponse> {
    return this.#_service.create({
      ...payload,
      userId: payload.userId,
    })
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  @ApiBody({
    type: ProductUpdateRequestDto,
  })
  @ApiResponse({
    type: ProductUpdateResponseDto,
    status: HttpStatus.OK,
    description: HttpMessage.OK,
  })
  @ApiResponse({
    type: ForbiddenDto,
    status: HttpStatus.FORBIDDEN,
    description: HttpMessage.FORBIDDEN,
  })
  @ApiResponse({
    type: UnprocessableEntityDto,
    status: HttpStatus.UNPROCESSABLE_ENTITY,
    description: HttpMessage.UNPROCESSABLE_ENTITY,
  })
  @ApiResponse({
    type: InternalServerErrorDto,
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: HttpMessage.INTERNAL_SERVER_ERROR,
  })
  update(
    @Param('id', new IsUuidPipe()) id: string,
    @Body() payload: ProductUpdateRequestDto,
  ): Promise<ProductUpdateResponse> {
    return this.#_service.update(id, {
      ...payload,
    })
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiResponse({
    type: ProductDeleteResponseDto,
    status: HttpStatus.OK,
    description: HttpMessage.OK,
  })
  @ApiResponse({
    type: ForbiddenDto,
    status: HttpStatus.FORBIDDEN,
    description: HttpMessage.FORBIDDEN,
  })
  @ApiResponse({
    type: UnprocessableEntityDto,
    status: HttpStatus.UNPROCESSABLE_ENTITY,
    description: HttpMessage.UNPROCESSABLE_ENTITY,
  })
  @ApiResponse({
    type: InternalServerErrorDto,
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: HttpMessage.INTERNAL_SERVER_ERROR,
  })
  delete(@Param('id', new IsUuidPipe()) id: string): Promise<ProductDeleteResponse> {
    return this.#_service.delete(id)
  }
}
