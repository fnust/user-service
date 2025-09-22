import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';

import { FileOutputDto } from '@api/v1/file/dtos';
import { AuthTypeEnum, ExampleValueEnum, RoleNameEnum } from '@shared/enums';

export class UserDetailInfoOutputDto {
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
        title: 'Роль',
        example: RoleNameEnum.USER,
    })
    role: RoleNameEnum;

    @AutoMap()
    @ApiProperty({
        title: 'Логин',
        example: ExampleValueEnum.LOGIN,
    })
    login?: string;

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
        title: 'Количество друзей',
        example: 5,
    })
    friendsNumber: number;

    @AutoMap()
    @ApiProperty({
        title: 'O-Auth тип',
        example: AuthTypeEnum.VK,
    })
    oauthType?: AuthTypeEnum;

    @AutoMap()
    @ApiProperty({
        title: 'Фото',
        type: FileOutputDto,
    })
    photo: FileOutputDto;
}
