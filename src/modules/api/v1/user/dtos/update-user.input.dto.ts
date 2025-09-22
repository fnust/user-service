import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import { IsOptional, IsUUID } from 'class-validator';

import { ExampleValueEnum } from '@shared/enums';

import { CreateUserInputDto } from './create-user.input.dto';

export class UpdateUserInputDto extends PartialType(OmitType(CreateUserInputDto, ['password'])) {
    @ApiProperty({
        title: 'ИД фото',
        example: ExampleValueEnum.UUID,
        required: false,
    })
    @IsUUID()
    @IsOptional()
    photoId: string;
}
