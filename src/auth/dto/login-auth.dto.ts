import { IsEmail } from "class-validator";

export class LoginAuthDto {
    @IsEmail({}, { message: "Email Inválido." })
    email: string;
    password: string;
}
