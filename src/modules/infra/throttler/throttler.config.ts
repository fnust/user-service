import type { ThrottlerAsyncOptions, ThrottlerModuleOptions } from '@nestjs/throttler';

import { AppConfigModule } from '@infra/config/config.module';
import { AppConfigService } from '@infra/config/config.service';

export const throttlerConfig: ThrottlerAsyncOptions = {
    imports: [AppConfigModule],
    inject: [AppConfigService],
    useFactory: (configService: AppConfigService): ThrottlerModuleOptions => ({
        throttlers: [
            {
                ttl: configService.throttlerTtl,
                limit: configService.throttlerLimit,
            },
        ],
    }),
};
