import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
    @IsString({ message: 'O nome precisa ser um texto' })
    name: string;
    @IsEmail({}, { message: 'E-mail inválido' })
    email: string;

    @MinLength(8, { message: 'A senha deve ter pelo menos 8 caracteres' })
    password: string;
}
