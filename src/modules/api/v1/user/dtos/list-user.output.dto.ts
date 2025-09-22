import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';

import { FileOutputDto } from '@api/v1/file/dtos';
import { ExampleValueEnum } from '@shared/enums';

export class ListUserOutputDto {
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
        title: 'Рейтинг',
        example: 1,
    })
    rating: number;

    @AutoMap()
    @ApiProperty({
        title: 'Очки',
        example: 1000,
    })
    totalPoints: number;

    @AutoMap()
    @ApiProperty({
        title: 'Заблокирован/не заблокирован',
        example: false,
    })
    isBlock: boolean;

    @AutoMap()
    @ApiProperty({
        title: 'Фото',
        type: FileOutputDto,
    })
    photo: FileOutputDto;
}
