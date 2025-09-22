import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

import { ExampleValueEnum } from '@shared/enums';

export class UploadFileInputDto {
    @ApiProperty({
        title: 'Тип файла',
        example: ExampleValueEnum.FILE_TYPE,
    })
    @IsString()
    readonly type: string;

    @ApiProperty({
        title: 'Имя файла',
        example: ExampleValueEnum.FILE_NAME,
        required: false,
    })
    @IsString()
    @IsOptional()
    readonly name: string;

    @ApiProperty({
        type: 'string',
        format: 'binary',
        title: 'Файл для загрузки',
    })
    file: Express.Multer.File;
}
