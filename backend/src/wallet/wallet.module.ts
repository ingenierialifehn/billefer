import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WalletService } from './wallet.service';
import { WalletController } from './wallet.controller';
import { Wallet } from '../database/entities/wallet.entity';
import { PaymentSession } from '../database/entities/payment-session.entity';
import { ClientsModule } from '../clients/clients.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([Wallet, PaymentSession]),
        ClientsModule,
    ],
    controllers: [WalletController],
    providers: [WalletService],
})
export class WalletModule { }
