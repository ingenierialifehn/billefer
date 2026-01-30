import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from 'typeorm';

@Entity()
export class Client {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    documento: string;

    @Column()
    nombres: string;

    @Column({ unique: true })
    email: string;

    @Column({ unique: true })
    celular: string;

    @Column({ select: false })
    password: string;

    @OneToOne('Wallet', 'client', { cascade: true })
    @JoinColumn()
    wallet: any;
}
