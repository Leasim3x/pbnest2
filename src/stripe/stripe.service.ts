import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { StripeAccountSummaryDto } from 'src/customer/dto/stripe-account-summary.dto';
import Stripe from 'stripe';

@Injectable()
export class StripeService {
    private stripe: Stripe;

    constructor() {
        this.stripe = new Stripe(
            process.env.STRIPE_SECRET_KEY ?? (() => { throw new Error('STRIPE_SECRET_KEY no definida'); })(),
            { apiVersion: '2025-07-30.basil' },
        );
    }

    async checkConnection(): Promise<StripeAccountSummaryDto> {
        try {
            const account = await this.stripe.accounts.retrieve();

            const mappedData = {
                success: true,
                accountId: account.id,
                email: account.email ?? 'Sin email',
                country: account.country ?? 'N/A',
                chargesEnabled: account.charges_enabled,
                payoutsEnabled: account.payouts_enabled,
            };

            console.log('[StipeService.checkConnection] Datos esenciales', mappedData);

            return mappedData;


        } catch (error: any) {
            console.error('Error en la conexión con Stripe: ', error.type, error.message);
            throw new InternalServerErrorException('No se pudo conectar a Stripe');
        }
    }
}