import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString } from 'class-validator';

export class CreateCustomerDto {
  @ApiProperty({ example: 'Juan Pérez' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'juanperez@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '+5215551234567', required: false })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({ example: 'Av. Reforma 123', required: false })
  @IsOptional()
  address_line1?: string;

  @ApiProperty({ example: 'Ciudad de México', required: false })
  @IsOptional()
  city?: string;

  @ApiProperty({ example: 'MX', required: false })
  @IsOptional()
  country?: string;
}