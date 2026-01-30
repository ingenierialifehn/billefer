import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Client } from '../database/entities/client.entity';
import { Wallet } from '../database/entities/wallet.entity';
import { CreateClientDto } from './dto/create-client.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class ClientsService {
    constructor(
        @InjectRepository(Client)
        private clientRepo: Repository<Client>,
    ) { }

    async create(createClientDto: CreateClientDto) {
        const { documento, email, celular } = createClientDto;

        // Check if exists
        const existing = await this.clientRepo.findOne({
            where: [
                { documento },
                { email },
                { celular }
            ]
        });

        if (existing) {
            throw new BadRequestException('El cliente ya existe (Documento, Email o Celular duplicado).');
        }

        const client = this.clientRepo.create(createClientDto);

        // Hash password (default is documento)
        const salt = await bcrypt.genSalt();
        client.password = await bcrypt.hash(documento, salt);

        // Create Wallet (Repo not needed because of cascade: true in Client entity)
        client.wallet = new Wallet();
        client.wallet.balance = 0;

        return await this.clientRepo.save(client);
    }

    async findByEmail(email: string) {
        return this.clientRepo.findOne({
            where: { email },
            select: ['id', 'email', 'password', 'nombres', 'documento', 'celular']
        });
    }

    async findByDocumentAndPhone(documento: string, celular: string) {
        return this.clientRepo.findOne({
            where: { documento, celular },
            relations: ['wallet']
        });
    }

    async findById(id: number) {
        return this.clientRepo.findOne({
            where: { id },
            relations: ['wallet']
        });
    }
}
