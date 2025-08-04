import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, } from 'class-validator';

export class CreateCustomerDto {
    @IsNotEmpty()
    @ApiProperty({ example: 'Juan Pérez', description: 'Nombre del cliente' })
    name: string;

    @IsEmail()
    @ApiProperty({ example: 'juan.perez@example.com', description: 'Correo electronico del cliente'})
    email: string
}