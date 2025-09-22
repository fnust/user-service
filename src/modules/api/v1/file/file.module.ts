import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AwsModule } from '@infra/aws/aws.module';
import { AppConfigModule } from '@infra/config/config.module';
import { FileEntity } from '@infra/postgres/entities';

import { FileController } from './file.controller';
import { FileService } from './file.service';
// import { FileProfile } from './profiles';

@Module({
    imports: [TypeOrmModule.forFeature([FileEntity]), AppConfigModule, AwsModule],
    controllers: [FileController],
    providers: [FileService],
    exports: [FileService],
})
export class FileModule {}
