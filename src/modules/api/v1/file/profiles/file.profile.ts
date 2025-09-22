// import { Mapper, createMap, forMember, mapFrom } from '@automapper/core';
// import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
// import { Injectable } from '@nestjs/common';
//
// import { FileEntity } from '@infra/postgres/entities';
// import { buildUrl } from '@shared/helpers';
//
// import { FileOutputDto } from '../dtos';
// const BASE_URL = 'http://localhost:3000';
//
// @Injectable()
// export class FileProfile extends AutomapperProfile {
//     constructor(
//         @InjectMapper() mapper: Mapper,
//     ) {
//         super(mapper);
//     }
//
//     override get profile() {
//         return (mapper: Mapper) => {
//             createMap(
//                 mapper,
//                 FileEntity,
//                 FileOutputDto,
//                 forMember(
//                     (d) => d.url,
//                     mapFrom((source) => buildUrl(BASE_URL, source.url)),
//                 ),
//             );
//         };
//     }
// }
//TODO вернуть если актуально