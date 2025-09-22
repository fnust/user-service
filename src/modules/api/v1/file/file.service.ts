import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindManyOptions, FindOneOptions, In, Repository } from 'typeorm';

import { AwsService } from '@infra/aws/aws.service';
import { FileEntity } from '@infra/postgres/entities';
import { ErrorCodeEnum } from '@shared/enums';
import { EntityNotFoundException, ErrorWithKeyException } from '@shared/exceptions';

import { UploadFileInputDto } from './dtos';

@Injectable()
export class FileService {
    private readonly logger = new Logger(FileService.name);

    constructor(
        private awsService: AwsService,
        @InjectRepository(FileEntity)
        private readonly fileRepository: Repository<FileEntity>,
    ) {}

    public async getAll(options: FindManyOptions<FileEntity>): Promise<FileEntity[]> {
        return this.fileRepository.find(options);
    }

    public async exists(options: FindOneOptions<FileEntity>): Promise<FileEntity> {
        const file = await this.fileRepository.findOne(options);
        if (!file) {
            throw new EntityNotFoundException('File');
        }

        return file;
    }

    public async upload(file: Express.Multer.File, dto: UploadFileInputDto): Promise<FileEntity> {
        const { type, name } = dto;
        if (!file) {
            throw new ErrorWithKeyException(ErrorCodeEnum.NO_FILE, 'File is undefined');
        }

        const [path] = await this.awsService.uploadFile(file, name);
        const uploadFile = this.fileRepository.create({ url: path, type });

        return this.fileRepository.save(uploadFile);
    }

    public async delete(ids: string[]): Promise<Boolean> {
        const result = await this.fileRepository.delete({ id: In(ids) });
        return (result.affected || 0) > 0;
    }
}
