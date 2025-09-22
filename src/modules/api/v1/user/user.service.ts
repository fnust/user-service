import { Inject, Injectable, Logger } from '@nestjs/common';
import { FindOneOptions, Not } from 'typeorm';

import { FileEntity, UserEntity } from '@infra/postgres/entities';
import { IUniversalPaginationDto } from '@shared/dtos';
import { ErrorCodeEnum, RoleNameEnum } from '@shared/enums';
import {
    AlreadyExistsException,
    EntityNotFoundException,
    ErrorWithKeyException,
} from '@shared/exceptions';
import { hash, verify } from '@shared/helpers';
import { UserTokenPayload } from '@shared/interfaces';

import {
    CreateUserInputDto,
    ListUserInputDto,
    UpdatePasswordInputDto,
    UpdateUserInputDto,
} from './dtos';
import { UserRepository } from './user.repository';
import { FileService } from '../file/file.service';

@Injectable()
export class UserService {
    private readonly logger = new Logger(UserService.name);

    constructor(
        private readonly fileService: FileService,
        @Inject(UserRepository)
        private readonly userRepository: UserRepository,
    ) {}

    public async getList(
        dto: ListUserInputDto,
        user: UserTokenPayload,
        pagination: IUniversalPaginationDto,
    ): Promise<[UserEntity[], number]> {
        return this.userRepository.getList(
            { ...dto, userId: user.id, role: user.role },
            pagination,
        );
    }

    public async getOne(options: FindOneOptions<UserEntity>): Promise<UserEntity | null> {
        return this.userRepository.findOne(options);
    }

    public async exists(options: FindOneOptions<UserEntity>): Promise<UserEntity> {
        const user = await this.userRepository.findOne(options);
        if (!user) {
            throw new EntityNotFoundException('User');
        }

        return user;
    }

    public async getRandomUser(excludedUserId: string): Promise<UserEntity> {
        const count = await this.userRepository.count({
            where: { id: Not(excludedUserId), role: RoleNameEnum.USER },
        });

        if (count === 0) {
            throw new ErrorWithKeyException(
                ErrorCodeEnum.NO_RANDOM_USER,
                'No other users available',
            );
        }

        const randomSkip = Math.floor(Math.random() * count);
        const users = await this.userRepository.find({
            where: { id: Not(excludedUserId), role: RoleNameEnum.USER },
            skip: randomSkip,
            take: 1,
        });

        return users[0];
    }

    public async create(dto: CreateUserInputDto): Promise<UserEntity> {
        const user = this.userRepository.create(dto);
        return this.userRepository.save(user);
    }

    public async update(id: string, dto: UpdateUserInputDto): Promise<UserEntity | null> {
        const { login, photoId, ...userData } = dto;

        if (login) {
            const exists = await this.userRepository.findOne({ where: { id: Not(id), login } });
            if (exists) {
                throw new AlreadyExistsException('User', login, 'login');
            }
        }

        let photo: FileEntity | (() => string) = () => 'NULL';
        if (photoId) {
            photo = await this.fileService.exists({ where: { id: photoId } });
        }

        const result = await this.userRepository.update(id, { ...userData, login, photo });
        if (result.affected === 0) {
            throw new EntityNotFoundException('User', id);
        }

        return this.userRepository.findOne({ where: { id }, relations: { photo: true } });
    }

    public async updatePassword(id: string, dto: UpdatePasswordInputDto): Promise<Boolean> {
        const { newPassword, oldPassword } = dto;
        const user = await this.exists({ where: { id } });

        if (!(await verify(oldPassword, user.password))) {
            throw new ErrorWithKeyException(ErrorCodeEnum.WRONG_PASSWORD, 'Wrong password');
        }

        const result = await this.userRepository.update(id, { password: await hash(newPassword) });
        return result.affected === 1;
    }

    public async block(id: string): Promise<Boolean> {
        const result = await this.userRepository.update(id, { isBlock: true });
        if (result.affected === 0) {
            throw new EntityNotFoundException('User', id);
        }

        return result.affected === 1;
    }
}
