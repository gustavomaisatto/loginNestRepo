import { IsEnum } from "class-validator";
import { UserRole } from "../entities/user.entity";

export class updateRoleDto {
    @IsEnum(UserRole)
    role: UserRole;
}   