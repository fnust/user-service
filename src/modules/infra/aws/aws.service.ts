import { inspect } from 'util';

import { Injectable, Logger } from '@nestjs/common';
import * as AWS from 'aws-sdk';
import { ManagedUpload } from 'aws-sdk/clients/s3';
import { v4 as uuidv4 } from 'uuid';

import { AppConfigService } from '@infra/config/config.service';
import { FILE_PATH } from '@shared/constants';
import { AclTypeEnum, ErrorCodeEnum } from '@shared/enums';
import { ErrorWithKeyException } from '@shared/exceptions';

@Injectable()
export class AwsService {
    private readonly logger = new Logger(AwsService.name);
    private readonly s3: AWS.S3;
    private readonly bucketName: string;

    constructor(private readonly configService: AppConfigService) {
        this.s3 = new AWS.S3({
            endpoint: this.configService.awsEndpoint,
            accessKeyId: this.configService.awsAccessKeyId,
            secretAccessKey: this.configService.awsSecretAccessKey,
        });

        this.bucketName = this.configService.awsBucket;
    }

    public async uploadFile(
        file: Express.Multer.File,
        name: string,
    ): Promise<[string, ManagedUpload.SendData]> {
        try {
            const filename = name
                ? this.prepareFileName(name)
                : this.generateFileName(file.originalname);
            const key = FILE_PATH + filename;

            const params: AWS.S3.PutObjectRequest = {
                Body: file.buffer,
                Bucket: this.bucketName,
                Key: key,
                ACL: AclTypeEnum.PUBLIC_READ,
                ContentType: file.mimetype,
            };

            const uploadResult = await this.s3.upload(params).promise();
            return [key, uploadResult];
        } catch (error) {
            throw new ErrorWithKeyException(ErrorCodeEnum.FAILED_UPLOAD, inspect(error));
        }
    }

    public async deleteFile(key: string): Promise<AWS.S3.DeleteObjectOutput | undefined> {
        try {
            const params: AWS.S3.DeleteObjectRequest = {
                Bucket: this.bucketName,
                Key: key,
            };

            return await this.s3.deleteObject(params).promise();
        } catch (error) {
            this.logger.error(`deleteFile(): ${inspect(error)}`);
            return;
        }
    }

    private prepareFileName(fileName: string): string {
        return fileName?.replace(/ /g, '_');
    }

    private generateFileName(fileName: string) {
        const ext = fileName.substring(fileName.lastIndexOf('.')).toLowerCase();
        return uuidv4() + ext;
    }
}
