import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { Exclude, Expose } from 'class-transformer';
export enum UserRole {
    ADMIN = 'admin',
    DOORMAN = 'doorman',
    USER = 'user',
}
@Entity()
export class User {
    @PrimaryGeneratedColumn("increment")
    @Expose()
    id: number;

    @Column()
    name: string;

    @Column({ unique: true })
    @Expose()
    email: string;

    @Column()
    @Exclude()
    password: string;

    @Column(
        {
            type: 'simple-enum',
            enum: UserRole,
            default: UserRole.USER
        }
    )
    @Exclude()
    role: UserRole

    @Column()
    @Exclude()
    salt: string

}
