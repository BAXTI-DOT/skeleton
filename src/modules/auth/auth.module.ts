import { Global, Module } from '@nestjs/common'
import { PgModule } from '@postgres'
import { AuthService } from './auth.service'
import { AuthModelService } from './auth.model'
import { AuthController } from './auth.controller'

@Global()
@Module({
  imports: [PgModule],
  providers: [AuthService, AuthModelService],
  controllers: [AuthController],
})
export class AuthModule {}
