import { NestFactory } from '@nestjs/core'
import { VersioningType } from '@nestjs/common'
import { SwaggerModule } from '@nestjs/swagger'
import { GlobalExceptionFilter } from '@exceptions'
import { AppModule } from './app.module'
import { appConfig, swaggerConfig } from '@configs'
import { AuthModule, ProductModule } from '@modules'
import { ValidationPipe } from '@validators'

setImmediate(async (): Promise<void> => {
  const app = await NestFactory.create(AppModule, {
    cors: {
      maxAge: 0,
      origin: ['*'],
      methods: ['*'],
      credentials: false,
      allowedHeaders: ['*'],
      exposedHeaders: [],
      preflightContinue: false,
      optionsSuccessStatus: 200,
    },
  })

  app.enableVersioning({
    type: VersioningType.URI,
    prefix: 'api/v',
  })

  app.useGlobalFilters(new GlobalExceptionFilter())
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      stopAtFirstError: true,
    }),
  )

  const document = SwaggerModule.createDocument(app, swaggerConfig, {
    include: [ProductModule, AuthModule],
  })

  SwaggerModule.setup('/docs', app, document, {
    swaggerOptions: {
      defaultModelsExpandDepth: -1,
    },
  })

  await app.listen(appConfig().port, appConfig().host)
})
