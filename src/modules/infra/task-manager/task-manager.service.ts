import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { subHours } from 'date-fns';
import { LessThanOrEqual } from 'typeorm';

import { FileService } from '@api/v1/file/file.service';
import { FileEntity } from '@infra/postgres/entities';

import { AwsService } from '../aws/aws.service';

@Injectable()
export class TaskManagerService {
    private readonly logger: Logger = new Logger(TaskManagerService.name);

    constructor(
        private readonly fileService: FileService,
        private readonly awsService: AwsService,
    ) {}

    @Cron(CronExpression.EVERY_6_HOURS)
    async removeFilesWithoutRelation(): Promise<void> {
        const now = new Date();
        const files = await this.fileService.getAll({
            where: { createdAt: LessThanOrEqual(subHours(now, 6)) },
            relations: { users: true },
        });

        const filesWithoutRelations: FileEntity[] = files.filter((file) =>
            Object.values(file).every(
                (value) => value === null || (typeof value !== 'object' && !Array.isArray(value)),
            ),
        );

        const removedFiles = await this.fileService.delete(
            filesWithoutRelations.map((file) => {
                this.awsService.deleteFile(file?.url);
                return file.id;
            }),
        );

        if (!removedFiles) {
            return;
        }

        this.logger.log(`${removedFiles} files without relations were deleted`);
    }
}
