import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { WalletService } from './wallet.service';
import { RechargeWalletDto } from './dto/recharge-wallet.dto';
import { RequestPaymentDto } from './dto/request-payment.dto';
import { ConfirmPaymentDto } from './dto/confirm-payment.dto';

@Controller('wallet')
export class WalletController {
    constructor(private readonly walletService: WalletService) { }

    @Post('recharge')
    recharge(@Body() dto: RechargeWalletDto) {
        return this.walletService.recharge(dto);
    }

    @Get('balance')
    getBalance(@Query('documento') documento: string, @Query('celular') celular: string) {
        return this.walletService.getBalance(documento, celular);
    }

    @Post('request-payment')
    requestPayment(@Body() dto: RequestPaymentDto) {
        return this.walletService.requestPayment(dto.documento, dto.celular, dto.valor);
    }

    @Post('confirm-payment')
    confirmPayment(@Body() dto: ConfirmPaymentDto) {
        return this.walletService.confirmPayment(dto);
    }
}
