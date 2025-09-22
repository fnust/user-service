import { Module } from '@nestjs/common';

import { FileModule } from '@api/v1/file/file.module';

import { TaskManagerService } from './task-manager.service';
import { AwsModule } from '../aws/aws.module';

@Module({
    imports: [AwsModule, FileModule],
    providers: [TaskManagerService],
})
export class TaskManagerModule {}
