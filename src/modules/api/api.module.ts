import { classes } from '@automapper/classes';
import { AutomapperModule } from '@automapper/nestjs';
import { Module } from '@nestjs/common';

import { FileModule } from './v1/file/file.module';
import { UserModule } from './v1/user/user.module';

@Module({
    imports: [
        AutomapperModule.forRoot({
            strategyInitializer: classes(),
        }),
        UserModule,
        FileModule,
    ],
})
export class ApiModule {}
