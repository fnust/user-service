import { ApiProperty } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';

import { ExampleValueEnum } from '@shared/enums';

export class CreateUserInputDto {
    @ApiProperty({
        title: 'Имя',
        example: ExampleValueEnum.FIRST_NAME,
    })
    lastName: string;

    @ApiProperty({
        title: 'Фамилия',
        example: ExampleValueEnum.LAST_NAME,
    })
    firstName: string;

    @ApiProperty({
        title: 'Логин',
        example: ExampleValueEnum.LOGIN,
    })
    @IsOptional()
    login?: string;

    @ApiProperty({
        title: 'Пароль',
        example: ExampleValueEnum.PASSWORD,
    })
    @IsOptional()
    password?: string;
}
