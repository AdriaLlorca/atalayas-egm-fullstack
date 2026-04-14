import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaService } from 'src/prisma/prisma.service';
import { StorageService } from 'src/storage/storage.service'; // 👈 El que faltaba según el error

@Module({
  controllers: [AuthController],
  providers: [
    AuthService,
    PrismaService,
    StorageService, // 👈 Agrégalo aquí
  ],
  exports: [AuthService],
})
export class AuthModule {}
