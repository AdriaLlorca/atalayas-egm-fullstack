import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();

    if (!user) {
      console.error('🚫 RolesGuard: No se encontró usuario en la petición');
      throw new ForbiddenException('Usuario no autenticado en RolesGuard');
    }

    // Normalizamos los nombres para evitar errores de GENERAL_ADMIN vs GENERAL-ADMIN
    const userRole = user.role?.toUpperCase().replace(/-/g, '_');
    const hasRole = requiredRoles.some(
      (role) => role.toUpperCase().replace(/-/g, '_') === userRole,
    );

    if (!hasRole) {
      console.error(
        `🚫 RolesGuard: El rol del usuario [${userRole}] no coincide con los permitidos [${requiredRoles}]`,
      );
    }

    return hasRole;
  }
}
