import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';

import { FileOutputDto } from '@api/v1/file/dtos';
import { ExampleValueEnum } from '@shared/enums';

export class RandomUserOutputDto {
    @AutoMap()
    @ApiProperty({
        title: 'ИД',
        example: ExampleValueEnum.UUID,
    })
    id: string;

    @AutoMap()
    @ApiProperty({
        title: 'Имя',
        example: ExampleValueEnum.FIRST_NAME,
    })
    lastName: string;

    @AutoMap()
    @ApiProperty({
        title: 'Фамилия',
        example: ExampleValueEnum.LAST_NAME,
    })
    firstName: string;

    @AutoMap()
    @ApiProperty({
        title: 'Цвет',
        example: ExampleValueEnum.COLOR,
    })
    color: string;

    @AutoMap()
    @ApiProperty({
        title: 'Фото',
        type: FileOutputDto,
    })
    photo: FileOutputDto;
}
