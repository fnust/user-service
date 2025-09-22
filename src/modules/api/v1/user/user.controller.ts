import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import {
    Body,
    Controller,
    Get,
    Param,
    ParseUUIDPipe,
    Patch,
    Put,
    Query,
    UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ThrottlerGuard } from '@nestjs/throttler';

import { UserEntity } from '@infra/postgres/entities';
import { CurrentUser, HttpCustomResponse, RolesHasAccess } from '@shared/decorators';
import { UniversalPaginationDto } from '@shared/dtos';
import { RoleNameEnum } from '@shared/enums';
import { UserTokenPayload } from '@shared/interfaces';

import {
    ListUserInputDto,
    ListUserOutputDto,
    RandomUserOutputDto,
    UpdatePasswordInputDto,
    UpdateUserInputDto,
    UserDetailInfoOutputDto,
    UserShortInfoOutputDto,
} from './dtos';
import { UserService } from './user.service';

@ApiTags('Пользователи')
@ApiBearerAuth('AccessToken')
@UseGuards(ThrottlerGuard)
@Controller({ path: 'users', version: '1' })
export class UserController {
    constructor(
        @InjectMapper() private readonly mapper: Mapper,
        private userService: UserService,
    ) {}

    @ApiOperation({ summary: 'Получение списка пользовалей' })
    @HttpCustomResponse({ type: [ListUserOutputDto], withMeta: true })
    @RolesHasAccess(RoleNameEnum.ALL)
    @Get('list')
    async getList(
        @Query() dto: ListUserInputDto,
        @Query() paginationDto: UniversalPaginationDto,
        @CurrentUser() user: UserTokenPayload,
    ) {
        const [users, total] = await this.userService.getList(dto, user, paginationDto);

        return [
            this.mapper.mapArray(users, UserEntity, ListUserOutputDto),
            { ...paginationDto, total },
        ];
    }

    @ApiOperation({ summary: 'Получение информации о себе' })
    @HttpCustomResponse({ type: UserDetailInfoOutputDto })
    @RolesHasAccess(RoleNameEnum.ALL)
    @Get('me')
    async getMe(@CurrentUser() user: UserTokenPayload) {
        const result = await this.userService.exists({
            where: { id: user.id },
            relations: { photo: true },
        });

        return this.mapper.map(result, UserEntity, UserDetailInfoOutputDto);
    }

    @ApiOperation({ summary: 'Получение случайного пользователя, исключая себя' })
    @HttpCustomResponse({ type: RandomUserOutputDto })
    @RolesHasAccess(RoleNameEnum.ALL)
    @Get('random')
    async getRandom(@CurrentUser() user: UserTokenPayload) {
        const result = await this.userService.getRandomUser(user.id);
        return this.mapper.map(result, UserEntity, RandomUserOutputDto);
    }

    @ApiOperation({ summary: 'Изменение пользователя' })
    @RolesHasAccess(RoleNameEnum.USER)
    @HttpCustomResponse({ type: UserShortInfoOutputDto })
    @Put()
    async update(@Body() dto: UpdateUserInputDto, @CurrentUser() user: UserTokenPayload) {
        const result = await this.userService.update(user.id, dto);
        return this.mapper.map(result, UserEntity, UserShortInfoOutputDto);
    }

    @ApiOperation({ summary: 'Изменение пароля пользователя' })
    @RolesHasAccess(RoleNameEnum.USER)
    @HttpCustomResponse({ type: Boolean })
    @Patch('password')
    async updatePassword(
        @Body() dto: UpdatePasswordInputDto,
        @CurrentUser() user: UserTokenPayload,
    ) {
        return this.userService.updatePassword(user.id, dto);
    }

    @ApiOperation({ summary: 'Блокировка пользователя' })
    @RolesHasAccess(RoleNameEnum.ADMIN)
    @HttpCustomResponse({ type: Boolean })
    @Patch('block/:id')
    async block(@Param('id', ParseUUIDPipe) id: string) {
        return this.userService.block(id);
    }
}
