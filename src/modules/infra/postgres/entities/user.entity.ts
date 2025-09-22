import { AutoMap } from '@automapper/classes';
import {
    Column,
    CreateDateColumn,
    Entity,
    ManyToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';

import { RoleNameEnum } from '@shared/enums';

import { FileEntity } from './file.entity';

@Entity('users')
export class UserEntity {
    @AutoMap()
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @AutoMap()
    @Column({ nullable: true })
    lastName: string;

    @AutoMap()
    @Column()
    firstName: string;

    @AutoMap()
    @Column({ type: 'enum', enum: RoleNameEnum, default: RoleNameEnum.USER })
    role: RoleNameEnum;

    @AutoMap()
    @Column({ unique: true, nullable: true })
    login: string;

    @AutoMap()
    @Column({ nullable: true })
    password: string;

    @AutoMap()
    @Column({ default: false })
    isBlock: boolean;

    @ManyToOne(() => FileEntity, (file) => file.users, {
        onDelete: 'SET NULL',
    })
    photo: FileEntity;

    @AutoMap()
    @CreateDateColumn()
    createdAt: Date;

    @AutoMap()
    @UpdateDateColumn()
    updatedAt: Date;
}
