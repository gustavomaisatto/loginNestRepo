import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { ROLES_KEY } from "./roles.decorator";
import { UserRole } from "src/users/entities/user.entity";

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {
        const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);

        if (!requiredRoles) return true;

        const { user } = context.switchToHttp().getRequest();
        if (!user) {
            throw new ForbiddenException('Usuário não autenticado');
        }
        if (!requiredRoles.includes(user.role)) {
            throw new ForbiddenException(`Acesso negado: necessário perfil ${requiredRoles.join(', ')}`);
        }
        return requiredRoles.includes(user.role);
    }
}