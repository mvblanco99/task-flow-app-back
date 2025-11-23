import { IsString, IsOptional, IsEnum, IsDateString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTaskDto {
  @ApiProperty({
    description: 'Título de la tarea',
    example: 'Completar reporte mensual',
    minLength: 3,
  })
  @IsString()
  @MinLength(3)
  title: string;

  @ApiProperty({
    description: 'Descripción detallada de la tarea',
    example: 'Incluir métricas de ventas y marketing',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    description: 'Estado actual de la tarea',
    enum: ['pending', 'in-progress', 'completed'],
    default: 'pending',
    required: false,
  })
  @IsEnum(['pending', 'in-progress', 'completed'])
  @IsOptional()
  status?: string;

  @ApiProperty({
    description: 'Nivel de prioridad',
    enum: ['low', 'medium', 'high'],
    default: 'medium',
    required: false,
  })
  @IsEnum(['low', 'medium', 'high'])
  @IsOptional()
  priority?: string;

  @ApiProperty({
    description: 'Fecha de vencimiento (ISO 8601)',
    example: '2024-12-31T23:59:59.999Z',
    required: false,
  })
  @IsDateString()
  @IsOptional()
  dueDate?: string;
}