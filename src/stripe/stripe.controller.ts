import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { StripeService } from './stripe.service';
import { StripeAccountSummaryDto } from 'src/customer/dto/stripe-account-summary.dto';

@Controller('stripe')
export class StripeController {
    constructor(private readonly stripeService: StripeService){}

    @Get('check')
    @HttpCode(HttpStatus.OK)
    async checkConnection(): Promise<StripeAccountSummaryDto> {
        return this.stripeService.checkConnection();
    }
}