import { Injectable } from '@nestjs/common'
import { PgService } from '@postgres'
import type {
  ProductFindOneRequest,
  ProductFindOneResponse,
  ProductSearchRequest,
  ProductSearchResponse,
  ProductCreateRequest,
  ProductCreateResponse,
  ProductUpdateRequest,
  ProductUpdateResponse,
  ProductDeleteRequest,
  ProductDeleteResponse,
} from './interfaces'

@Injectable()
export class ProductModelService {
  readonly #_pgService: PgService

  constructor(pgService: PgService) {
    this.#_pgService = pgService
  }

  async findOne(payload: ProductFindOneRequest): Promise<ProductFindOneResponse> {
    const rows = await this.#_pgService.fetch(
      `
        select 
            id,
            name,
            description,
            price,
            category,
            created_by,
            created_at 
        from products 
            where id = $1
        `,
      payload.id,
    )
    return rows ?? []
  }

  async search(params: ProductSearchRequest): Promise<ProductSearchResponse> {
    const filters: string[] = []
    const values: any[] = []

    // --- Dynamic filters ---
    if (params.search?.trim()) {
      values.push(`%${params.search}%`)
      filters.push(`(name ILIKE $${values.length} OR COALESCE(description, '') ILIKE $${values.length})`)
    }

    if (typeof params.minPrice === 'number') {
      values.push(params.minPrice)
      filters.push(`price >= $${values.length}`)
    }

    if (typeof params.maxPrice === 'number') {
      values.push(params.maxPrice)
      filters.push(`price <= $${values.length}`)
    }

    if (params.category?.trim()) {
      values.push(params.category)
      filters.push(`category ILIKE $${values.length}`)
    }

    // --- Where clause ---
    const whereClause = filters.length ? filters.join(' AND ') : 'TRUE'

    // --- Pagination ---
    const limit = params.limit ?? 10
    const offset = params.offset ?? 0
    values.push(limit, offset)

    // --- Final SQL ---
    const sql = `
      SELECT id, name, description, price, category, created_by, created_at
      FROM products
      WHERE ${whereClause}
      ORDER BY created_at DESC
      LIMIT $${values.length - 1} OFFSET $${values.length};
    `

    const rows = await this.#_pgService.fetchAll(sql, values)

    return { items: rows, limit, offset }
  }

  async create(payload: ProductCreateRequest): Promise<ProductCreateResponse> {
    const { rows } = await this.#_pgService.fetch(
      `insert into 
            products (name, description, price, category, created_by) 
        values ($1, $2, $3, $4, $5) 
            returning id`,
      payload.name,
      payload.description ?? null,
      payload.price,
      payload.category ?? null,
      payload.userId,
    )
    return rows
  }

  async update(id: string, dto: Partial<ProductUpdateRequest>): Promise<ProductUpdateResponse> {
    const { rows } = await this.#_pgService.fetch(
      `update 
            products
        set 
            name = coalesce($2, name), 
            description = coalesce($3, description), 
            price = coalesce($4, price), 
            category = coalesce($5, category), 
            updated_at = now() 
        where 
            id = $1 
        returning 
          *`,
      id,
      dto.name ?? null,
      dto.description ?? null,
      dto.price ?? null,
      dto.category ?? null,
    )
    return rows
  }

  async delete(payload: ProductDeleteRequest): Promise<ProductDeleteResponse> {
    const { rows } = await this.#_pgService.fetch(
      `
        delete 
            from products 
        where 
            id = $1 
        returning id`,
      payload.id,
    )
    return rows
  }
}
