import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AnnouncementService } from './announcement.service';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from 'src/auth/auth.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';
import type { Request } from 'express';

@ApiBearerAuth()
@UseGuards(AuthGuard, RolesGuard)
@Controller('announcement')
export class AnnouncementController {
  constructor(private readonly announcementService: AnnouncementService) {}

  @Post()
  @Roles('ADMIN', 'GENERAL_ADMIN', 'ADMIN_GENERAL')
  create(@Body() dto: CreateAnnouncementDto, @Req() req: Request) {
    // Usamos 'any' temporalmente para que TS no bloquee la compilación por las propiedades email/role
    const user = req['user'] as any;

    console.log('--- INTENTO DE PUBLICACIÓN ---');
    if (user) {
      console.log('Usuario:', user.email);
      console.log('Rol:', user.role);
    }
    console.log('------------------------------');

    return this.announcementService.create(dto, user);
  }

  @Get()
  findAll(@Req() req: Request) {
    return this.announcementService.findAll(req['user'] as any);
  }

  @Delete(':id')
  @Roles('ADMIN', 'GENERAL_ADMIN', 'ADMIN_GENERAL')
  remove(@Param('id') id: string, @Req() req: Request) {
    return this.announcementService.remove(id, req['user'] as any);
  }
}
