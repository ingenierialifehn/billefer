import { IsNotEmpty, IsNumber, IsPositive, IsString, Min } from 'class-validator';

export class RequestPaymentDto {
    @IsString()
    @IsNotEmpty()
    documento: string;

    @IsString()
    @IsNotEmpty()
    celular: string;

    @IsNumber()
    @IsPositive()
    @Min(1)
    valor: number;
}
