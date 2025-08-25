import type { OnModuleInit, OnModuleDestroy } from '@nestjs/common'
import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { readFileSync } from 'fs'
import path from 'path'
import { Pool } from 'pg'

@Injectable()
export class PgService implements OnModuleInit, OnModuleDestroy {
  #_pool: Pool
  readonly #_connectionString: string

  constructor(config: ConfigService) {
    this.#_connectionString = config.getOrThrow<string>('database.url')
    this.#_pool = new Pool({ connectionString: this.#_connectionString })
  }

  async onModuleInit() {
    await this.#_pool.query('select 1')
    await this.#_seed()
  }

  async onModuleDestroy() {
    await this.#_pool.end()
  }

  async fetch<T = any>(SQL: string, ...params: any) {
    const client = await this.#_pool.connect()
    try {
      const { rows } = await client.query<T>(SQL, params.length ? params : null)
      return rows.length ? rows[0] : null
    } finally {
      client.release()
    }
  }

  async fetchAll<T = any>(SQL: string, params: any) {
    const client = await this.#_pool.connect()
    try {
      const { rows } = await client.query<T>(SQL, params.length ? params : null)
      return rows
    } finally {
      client.release()
    }
  }

  async #_seed() {
    const filePath = path.join(process.cwd(), 'src/postgres/sql/seed.sql')
    const sql = readFileSync(filePath, 'utf-8')
    await this.#_pool.query(sql)
    console.log('✅ Database seeded successfully')
  }
}
