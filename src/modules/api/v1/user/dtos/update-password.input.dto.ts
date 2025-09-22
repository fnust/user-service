import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

import { ExampleValueEnum } from '@shared/enums';

export class UpdatePasswordInputDto {
    @ApiProperty({
        title: 'Старый пароль',
        example: ExampleValueEnum.PASSWORD,
    })
    @IsString()
    oldPassword: string;

    @ApiProperty({
        title: 'Новый пароль',
        example: ExampleValueEnum.PASSWORD,
    })
    @IsString()
    newPassword: string;
}
