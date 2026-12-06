import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import type { RoleEnum } from "../types/users.type.js";

@Entity('users')
export class Users {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({
        type: 'varchar',
        unique: true,
        nullable: false
    })
    email!: string;

    @Column({
        type: 'varchar',
        nullable: false
    })
    password!: string;

    @Column({
        type: 'varchar',
        nullable: true
    })
    name!: string | null;

    @Column({
        type: 'varchar',
        default: 'USER',
        enum: ['USER', 'ADMIN']
    })
    role!: RoleEnum;
}