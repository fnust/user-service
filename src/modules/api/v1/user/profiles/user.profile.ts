import { Mapper, createMap, forMember, mapFrom, mapWith } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';

import { FileOutputDto } from '@api/v1/file/dtos';
import { FileEntity, UserEntity } from '@infra/postgres/entities';
import { getRandomColor } from '@shared/helpers/choice-color.helper';

import {
    ListUserOutputDto,
    RandomUserOutputDto,
    UserDetailInfoOutputDto,
    UserShortInfoOutputDto,
} from '../dtos';

@Injectable()
export class UserProfile extends AutomapperProfile {
    constructor(@InjectMapper() mapper: Mapper) {
        super(mapper);
    }

    override get profile() {
        return (mapper: Mapper) => {
            createMap(
                mapper,
                UserEntity,
                UserDetailInfoOutputDto,
                forMember(
                    (d) => d.friendsNumber,
                    mapFrom((source) => source.friends?.length || 0),
                ),
                forMember(
                    (d) => d.oauthType,
                    mapFrom((source) => source.oauths?.[0]?.type),
                ),
                forMember(
                    (d) => d.photo,
                    mapWith(FileOutputDto, FileEntity, (source) => source.photo),
                ),
            );
            createMap(
                mapper,
                UserEntity,
                ListUserOutputDto,
                forMember(
                    (d) => d.photo,
                    mapWith(FileOutputDto, FileEntity, (source) => source.photo),
                ),
            );
            createMap(
                mapper,
                UserEntity,
                UserShortInfoOutputDto,
                forMember(
                    (d) => d.photo,
                    mapWith(FileOutputDto, FileEntity, (source) => source.photo),
                ),
            );
            createMap(
                mapper,
                UserEntity,
                RandomUserOutputDto,
                forMember(
                    (d) => d.photo,
                    mapWith(FileOutputDto, FileEntity, (source) => source.photo),
                ),
                forMember(
                    (d) => d.color,
                    mapFrom(() => getRandomColor()),
                ),
            );
        };
    }
}
