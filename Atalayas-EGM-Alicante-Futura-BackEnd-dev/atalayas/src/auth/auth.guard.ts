import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly authService: AuthService,
    private readonly prismaService: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      console.error('🚫 AuthGuard: No se encontró el header de autorización');
      return false;
    }

    // 1. Limpieza del token (Elimina 'Bearer ' y posibles comillas extras)
    let token = authHeader.split(' ')[1];
    if (token) {
      token = token.replace(/['"]+/g, '');
    }

    if (!token) {
      console.error('🚫 AuthGuard: Token vacío tras procesar header');
      return false;
    }

    try {
      // 2. Obtener el usuario desde el servicio de auth
      const authUser = await this.authService.getUser(token);

      if (!authUser || !authUser.id) {
        console.error('🚫 AuthGuard: Token inválido o expirado');
        return false;
      }

      // 3. Buscar el usuario en la base de datos
      const publicUser = await this.prismaService.user.findUnique({
        where: { id: authUser.id },
      });

      if (!publicUser) {
        console.error(
          `🚫 AuthGuard: El usuario con ID ${authUser.id} no existe en la DB`,
        );
        return false;
      }

      // 4. Inyectar el usuario en la request (IMPORTANTE para que RolesGuard funcione)
      // Usamos tanto 'user' como 'user' dentro de req para compatibilidad
      request.user = publicUser;
      request['user'] = publicUser;

      console.log(
        '✅ AuthGuard: Acceso permitido para:',
        publicUser.email,
        'Rol:',
        publicUser.role,
      );
      return true;
    } catch (error) {
      console.error('💥 AuthGuard Error Crítico:', error.message);
      return false;
    }
  }
}
