import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import {
    Body,
    Controller,
    Delete,
    HttpStatus,
    Param,
    ParseUUIDPipe,
    Post,
    UploadedFile,
    UseGuards,
    UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ThrottlerGuard } from '@nestjs/throttler';

import { FileEntity } from '@infra/postgres/entities';
import { HttpCustomResponse, RolesHasAccess } from '@shared/decorators';
import { RoleNameEnum } from '@shared/enums';

import { FileOutputDto, UploadFileInputDto } from './dtos';
import { FileService } from './file.service';

@ApiTags('Файлы')
@ApiBearerAuth('AccessToken')
@UseGuards(ThrottlerGuard)
@Controller({ path: 'files', version: '1' })
export class FileController {
    constructor(
        private fileService: FileService,
        @InjectMapper() private readonly mapper: Mapper,
    ) {}

    @ApiOperation({ summary: 'Загрузка файла' })
    @RolesHasAccess(RoleNameEnum.ALL)
    @ApiConsumes('multipart/form-data')
    @UseInterceptors(FileInterceptor('file'))
    @HttpCustomResponse({ type: FileOutputDto, statusCode: HttpStatus.CREATED })
    @Post('/upload')
    async upload(@Body() dto: UploadFileInputDto, @UploadedFile() file: Express.Multer.File) {
        const result = await this.fileService.upload(file, dto);
        return this.mapper.map(result, FileEntity, FileOutputDto);
    }

    @ApiOperation({ summary: 'Удаление файла по ИД' })
    @RolesHasAccess(RoleNameEnum.ADMIN)
    @HttpCustomResponse({ type: Boolean })
    @Delete(':id')
    async delete(@Param('id', ParseUUIDPipe) id: string) {
        return this.fileService.delete([id]);
    }
}
