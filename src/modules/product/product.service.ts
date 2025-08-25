import { Injectable } from '@nestjs/common'
import { ProductModelService } from './product.model'
import type {
  ProductFindOneRequest,
  ProductFindOneResponse,
  ProductSearchRequest,
  ProductSearchResponse,
  ProductCreateRequest,
  ProductCreateResponse,
  ProductUpdateRequest,
  ProductUpdateResponse,
} from './interfaces'

@Injectable()
export class ProductService {
  readonly #_productModel: ProductModelService

  constructor(productModel: ProductModelService) {
    this.#_productModel = productModel
  }

  async productById(payload: ProductFindOneRequest): Promise<ProductFindOneResponse> {
    const product = await this.#_productModel.findOne({
      id: payload.id,
    })

    return product ?? null
  }

  async search(payload: ProductSearchRequest): Promise<ProductSearchResponse> {
    const productResult = await this.#_productModel.search({
      ...payload,
    })

    return productResult
  }

  async create(payload: ProductCreateRequest): Promise<ProductCreateResponse> {
    const product = await this.#_productModel.create({
      ...payload,
    })

    return product
  }

  async update(id: string, payload: ProductUpdateRequest): Promise<ProductUpdateResponse> {
    const product = await this.#_productModel.update(id, {
      ...payload,
    })

    return product
  }

  async delete(id: string): Promise<ProductUpdateResponse> {
    const product = await this.#_productModel.delete({ id })

    return product
  }
}
