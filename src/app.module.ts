import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { StripeModule } from "./stripe/stripe.module";;
import { CustomerModule } from "./customer/customer.module";
import { TypeOrmModule } from "@nestjs/typeorm";
import { typeOrmConfig } from "./database/typeorm.config";

//console.log('StripeModule: ', StripeModule);
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Permite usar process.env en todo el proyecto
    }),
    TypeOrmModule.forRootAsync({
      useFactory: typeOrmConfig,
      inject: [ConfigService],
    }),
    CustomerModule,
    StripeModule,
  ],
})
export class AppModule { }
