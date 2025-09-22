import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';

import { ExampleValueEnum, RoleNameEnum } from '@shared/enums';

export class ListUserInputDto {
    @ApiProperty({
        title: 'Поиск',
        required: false,
        example: ExampleValueEnum.FIRST_NAME,
    })
    @IsString()
    @IsOptional()
    search?: string;

    @IsUUID()
    @IsOptional()
    userId: string;

    @IsEnum(RoleNameEnum)
    @IsOptional()
    role?: RoleNameEnum;
}
