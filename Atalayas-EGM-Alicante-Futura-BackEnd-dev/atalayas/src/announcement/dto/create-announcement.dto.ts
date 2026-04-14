import { IsString, IsOptional, IsUUID, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';

export class CreateAnnouncementDto {
  @ApiProperty({ example: 'Actualización de política de vacaciones' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'A partir del 1 de enero las vacaciones se solicitan con 48h de antelación.' })
  @IsString()
  body: string;

  @ApiProperty({ default: false, required: false })
  @IsBoolean()
  @IsOptional()
  isPublic?: boolean;

  @ApiProperty({ required: false, example: '' })
  @IsUUID()
  @IsOptional()
  @Transform(({ value }) => value || undefined)
  companyId?: string;
}
