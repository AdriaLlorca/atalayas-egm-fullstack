import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
import { User } from '@prisma/client';

@Injectable()
export class AnnouncementService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(dto: CreateAnnouncementDto, requestUser: User) {
    if (requestUser.role === 'EMPLOYEE' || requestUser.role === 'PUBLIC') {
      throw new ForbiddenException('No tienes permisos para crear anuncios');
    }

    // Si es ADMIN, el anuncio siempre va a su empresa (no puede crear globales)
    if (requestUser.role === 'ADMIN') {
      return await this.prismaService.announcement.create({
        data: {
          title: dto.title,
          body: dto.body,
          isPublic: false,
          companyId: requestUser.companyId,
        },
      });
    }

    // GENERAL_ADMIN: puede crear globales (isPublic=true) o para una empresa concreta
    return await this.prismaService.announcement.create({
      data: {
        title: dto.title,
        body: dto.body,
        isPublic: dto.isPublic ?? false,
        companyId: dto.isPublic ? null : (dto.companyId ?? null),
      },
    });
  }

  async findAll(requestUser: User) {
    // GENERAL_ADMIN ve todos
    if (requestUser.role === 'GENERAL_ADMIN') {
      return await this.prismaService.announcement.findMany({
        include: { Company: { select: { id: true, name: true } } },
        orderBy: { createdAt: 'desc' },
      });
    }

    // EMPLOYEE y ADMIN ven los globales + los de su empresa
    return await this.prismaService.announcement.findMany({
      where: {
        OR: [
          { isPublic: true },
          { companyId: requestUser.companyId },
        ],
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async remove(id: string, requestUser: User) {
    if (requestUser.role === 'EMPLOYEE' || requestUser.role === 'PUBLIC') {
      throw new ForbiddenException('No tienes permisos para eliminar anuncios');
    }

    const announcement = await this.prismaService.announcement.findUnique({
      where: { id },
    });

    if (!announcement) {
      throw new NotFoundException('Anuncio no encontrado');
    }

    // ADMIN solo puede borrar los de su empresa
    if (
      requestUser.role === 'ADMIN' &&
      announcement.companyId !== requestUser.companyId
    ) {
      throw new ForbiddenException('No tienes permisos para eliminar este anuncio');
    }

    return await this.prismaService.announcement.delete({ where: { id } });
  }
}
