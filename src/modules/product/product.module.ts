import { Module } from '@nestjs/common'
import { ProductService } from './product.service'
import { ProductController } from './product.controller'
import { ProductModelService } from './product.model'
import { PgModule } from '@postgres'
import { AuthModule } from 'modules/auth'

@Module({
  imports: [PgModule, AuthModule],
  providers: [ProductService, ProductModelService],
  controllers: [ProductController],
})
export class ProductModule {}
