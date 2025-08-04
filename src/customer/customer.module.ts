import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customer } from './customer.entity';
import { CustomerService } from './customer.service';
import { CustomerController } from './customer.controller';

@Module({
    imports: [ TypeOrmModule.forFeature([Customer])], // Aquí se registra el repositorio
    providers: [CustomerService],
    controllers: [CustomerController],
    exports: [CustomerService], // Opcional si se va utilizar en otros modulos
})
export class CustomerModule {}
