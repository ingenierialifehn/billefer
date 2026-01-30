import { IsEmail, IsNotEmpty, IsString, Length, Matches } from 'class-validator';

export class CreateClientDto {
    @IsString()
    @IsNotEmpty()
    @Length(5, 20)
    documento: string;

    @IsString()
    @IsNotEmpty()
    @Length(3, 100)
    nombres: string;

    @IsEmail()
    email: string;

    @IsString()
    @IsNotEmpty()
    @Length(7, 15)
    celular: string;
}
