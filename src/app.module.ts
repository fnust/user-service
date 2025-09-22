import { MiddlewareConsumer, Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ApiModule } from '@api/api.module';
import { typeOrmConfig } from '@infra/postgres/typeorm.config';
import { TaskManagerModule } from '@infra/task-manager/task-manager.module';
import { throttlerConfig } from '@infra/throttler/throttler.config';
import { AppLoggerMiddleware } from '@shared/middlewares';

@Module({
    imports: [
        ApiModule,
        TypeOrmModule.forRootAsync(typeOrmConfig),
        ThrottlerModule.forRootAsync(throttlerConfig),
        TaskManagerModule,
    ],
})
export class AppModule {
    configure(consumer: MiddlewareConsumer) {
        consumer.apply(AppLoggerMiddleware).forRoutes('*path');
    }
}
