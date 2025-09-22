import { AutoMap } from '@automapper/classes';
import {
    Column,
    CreateDateColumn,
    Entity,
    OneToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';

import { QuestionEntity } from './question.entity';
import { UserEntity } from './user.entity';

@Entity('files')
export class FileEntity {
    @AutoMap()
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @AutoMap()
    @Column()
    url: string;

    @AutoMap()
    @Column()
    type: string;

    @OneToMany(() => UserEntity, (user) => user.photo)
    users: UserEntity[];

    @OneToMany(() => QuestionEntity, (question) => question.file)
    questions: QuestionEntity[];

    @AutoMap()
    @CreateDateColumn()
    createdAt: Date;

    @AutoMap()
    @UpdateDateColumn()
    updatedAt: Date;
}
