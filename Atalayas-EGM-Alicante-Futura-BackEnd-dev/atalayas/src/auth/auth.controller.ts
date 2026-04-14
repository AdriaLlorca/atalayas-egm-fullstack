import { Controller, Post, Body, Get, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import type { Request } from 'express';
import { AuthGuard } from './auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() loginDto: any) {
    return this.authService.login(loginDto);
  }

  @UseGuards(AuthGuard)
  @Get('profile')
  getProfile(@Req() req: Request) {
    // Usamos 'as any' para evitar los errores TS2339 de tu terminal
    const user = req['user'] as any;

    console.log('--- PERFIL SOLICITADO ---');
    console.log('Email:', user?.email);
    console.log('Rol:', user?.role);

    return user;
  }
}
