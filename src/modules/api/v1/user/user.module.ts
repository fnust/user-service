import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UserEntity } from '@infra/postgres/entities';

import { UserProfile } from './profiles';
import { UserController } from './user.controller';
import { UserRepository } from './user.repository';
import { UserService } from './user.service';
import { FileModule } from '../file/file.module';

@Module({
    imports: [TypeOrmModule.forFeature([UserEntity]), FileModule],
    controllers: [UserController],
    providers: [UserService, UserProfile, UserRepository],
    exports: [UserService],
})
export class UserModule {}
