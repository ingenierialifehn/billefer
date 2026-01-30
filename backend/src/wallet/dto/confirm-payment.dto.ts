import { IsNotEmpty, IsString, Length } from 'class-validator';

export class ConfirmPaymentDto {
    @IsString()
    @IsNotEmpty()
    @Length(6, 6)
    token: string;

    @IsString()
    @IsNotEmpty()
    sessionId: string;
}
