import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { appConfig, databaseConfig, jwtConfig, mailerConfig } from '@configs'
import { AuthModule, ProductModule } from '@modules'
import { PgModule } from '@postgres'

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [appConfig, databaseConfig, mailerConfig, jwtConfig],
      cache: true,
      isGlobal: true,
    }),
    PgModule,
    AuthModule,
    ProductModule,
  ],
})
export class AppModule {}
