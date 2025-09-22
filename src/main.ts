import { Logger, ValidationPipe, VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { initializeTransactionalContext } from 'typeorm-transactional';

import { AppConfigService } from '@infra/config/config.service';
import { AllExceptionsFilter } from '@shared/filters';
import { TransformInterceptor } from '@shared/interceptors';
import { SwaggerInitializer } from '@shared/swagger';

import { AppModule } from './app.module';

async function bootstrap() {
    initializeTransactionalContext();

    const app = await NestFactory.create(AppModule);
    const logger = new Logger('MAIN');
    const configService = app.get(AppConfigService);

    app.setGlobalPrefix('api', { exclude: ['docs/ws'] });

    app.useGlobalFilters(new AllExceptionsFilter());
    app.enableVersioning({ type: VersioningType.URI });
    app.useGlobalInterceptors(new TransformInterceptor());
    app.enableCors();

    app.useGlobalPipes(
        new ValidationPipe({
            transform: true,
            whitelist: true,
        }),
    );

    const swaggerInitializer = new SwaggerInitializer(configService);
    swaggerInitializer.init(app);

    await app.listen(3000, '0.0.0.0');

    const url = await app.getUrl();

    logger.verbose(`Server started at ${url}`);
    logger.verbose(`Swagger available on ${url}${configService.swaggerDocPath}`);
    logger.verbose(`Scalar available on ${url}${configService.scalarDocPath}`);
}

bootstrap();
