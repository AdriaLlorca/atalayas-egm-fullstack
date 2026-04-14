import { Module } from '@nestjs/common';
import { AnnouncementService } from './announcement.service';
import { AnnouncementController } from './announcement.controller';
import { AuthModule } from 'src/auth/auth.module'; // 👈 Importante
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  imports: [AuthModule], // 👈 Esto permite usar el AuthGuard
  controllers: [AnnouncementController],
  providers: [AnnouncementService, PrismaService],
})
export class AnnouncementModule {}
