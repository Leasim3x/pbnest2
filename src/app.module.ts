import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { StripeModule } from "./stripe/stripe.module";

//console.log('StripeModule: ', StripeModule);
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Permite usar process.env en todo el proyecto
    }),
    StripeModule,
  ],
})
export class AppModule { }
