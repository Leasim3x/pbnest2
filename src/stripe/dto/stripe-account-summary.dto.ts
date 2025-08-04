import { ApiProperty } from "@nestjs/swagger";

export class StripeAccountSummaryDto {
    @ApiProperty({ example: true }) success!: boolean;
    @ApiProperty({ example: 'acct_1234' }) accountId!: string;
    @ApiProperty({ example: 'MX' }) country?: string;
    @ApiProperty({ example: false }) chargesEnabled!: boolean;
}