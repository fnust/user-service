import { Injectable } from '@nestjs/common';
import { Brackets, DataSource, Repository } from 'typeorm';

import { UserEntity } from '@infra/postgres/entities';
import { IUniversalPaginationDto } from '@shared/dtos';
import { RoleNameEnum } from '@shared/enums';

import { ListUserInputDto } from './dtos';

@Injectable()
export class UserRepository extends Repository<UserEntity> {
    constructor(private readonly dataSource: DataSource) {
        super(UserEntity, dataSource.createEntityManager());
    }

    public async getList(
        filters: ListUserInputDto,
        { limit, skip }: IUniversalPaginationDto,
    ): Promise<[UserEntity[], number]> {
        const { userId, search, role } = filters;
        let qb = this.createQueryBuilder('user');

        qb.where('user.id != :userId', { userId });
        qb.andWhere('user.role = :role', { role: RoleNameEnum.USER });

        qb.leftJoin('user.photo', 'photo');

        if (search && search.trim()) {
            const searchTerm = `%${search.trim().toLowerCase()}%`;
            qb.andWhere(
                new Brackets((qb) => {
                    qb.where('LOWER(user.firstName) LIKE :searchTerm', { searchTerm });
                    qb.orWhere('LOWER(user.lastName) LIKE :searchTerm', { searchTerm });
                }),
            );
        }

        let attributes = [
            'user.id',
            'user.lastName',
            'user.firstName',
            'user.createdAt',
            'photo.url',
            'photo.type',
        ];

        if (role === RoleNameEnum.ADMIN) {
            attributes.push('user.isBlock');
        }

        if (role === RoleNameEnum.USER) {
            qb.andWhere('user.isBlock = :isBlock', { isBlock: false });
            attributes = attributes.concat(['user.totalPoints', 'user.rating']);
        }

        qb.select(attributes);

        qb.orderBy('user.createdAt', 'DESC');
        qb.skip(skip);
        qb.take(limit);

        return qb.getManyAndCount();
    }
}
