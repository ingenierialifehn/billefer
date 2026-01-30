import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Wallet } from '../database/entities/wallet.entity';
import { PaymentSession } from '../database/entities/payment-session.entity';
import { RechargeWalletDto } from './dto/recharge-wallet.dto';
import { ConfirmPaymentDto } from './dto/confirm-payment.dto';
import { ClientsService } from '../clients/clients.service';

@Injectable()
export class WalletService {
    constructor(
        @InjectRepository(Wallet)
        private walletRepo: Repository<Wallet>,
        private clientsService: ClientsService,
        @InjectRepository(PaymentSession)
        private sessionRepo: Repository<PaymentSession>,
    ) { }

    async recharge(dto: RechargeWalletDto) {
        const client = await this.clientsService.findByDocumentAndPhone(dto.documento, dto.celular);

        if (!client) {
            throw new NotFoundException('Cliente no encontrado');
        }

        client.wallet.balance = Number(client.wallet.balance) + Number(dto.valor);
        await this.walletRepo.save(client.wallet);

        return { balance: client.wallet.balance };
    }

    async getBalance(documento: string, celular: string) {
        const client = await this.clientsService.findByDocumentAndPhone(documento, celular);

        if (!client) {
            throw new NotFoundException('Cliente no encontrado');
        }

        return { balance: client.wallet.balance };
    }

    async requestPayment(documento: string, celular: string, valor: number) {
        const client = await this.clientsService.findByDocumentAndPhone(documento, celular);

        if (!client) {
            throw new NotFoundException('Cliente no encontrado');
        }

        if (Number(client.wallet.balance) < valor) {
            throw new BadRequestException('Saldo insuficiente');
        }

        const token = Math.floor(100000 + Math.random() * 900000).toString();
        const session = this.sessionRepo.create({
            token,
            amount: valor,
            clientId: client.id,
        });

        await this.sessionRepo.save(session);

        // Simulate Email
        console.log(`[SIMULATED EMAIL] To: ${client.email}, Token: ${token}, Session: ${session.sessionId}`);

        return { sessionId: session.sessionId };
    }

    async confirmPayment(dto: ConfirmPaymentDto) {
        const session = await this.sessionRepo.findOne({ where: { sessionId: dto.sessionId } });

        if (!session) {
            throw new NotFoundException('Sesión de pago inválida');
        }

        if (session.used) {
            throw new BadRequestException('El token ya fue utilizado');
        }

        if (session.token !== dto.token) {
            throw new BadRequestException('Token inválido');
        }

        const client = await this.clientsService.findById(session.clientId);

        if (!client) {
            throw new NotFoundException('Cliente no encontrado');
        }

        if (Number(client.wallet.balance) < Number(session.amount)) {
            throw new BadRequestException('Saldo insuficiente para completar la transacción');
        }

        client.wallet.balance = Number(client.wallet.balance) - Number(session.amount);
        await this.walletRepo.save(client.wallet);

        session.used = true;
        await this.sessionRepo.save(session);

        return { newBalance: client.wallet.balance, status: 'Pago Confirmado' };
    }
}
