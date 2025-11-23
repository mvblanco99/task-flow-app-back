import { IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PaginationDto } from '../../common/dtos/pagination.dto';

export class FilterTaskDto extends PaginationDto {
  @ApiProperty({
    description: 'Filtrar por estado de la tarea',
    enum: ['pending', 'in-progress', 'completed'],
    required: false,
    example: 'pending',
  })
  @IsEnum(['pending', 'in-progress', 'completed'])
  @IsOptional()
  status?: string;
}