import { IsNotEmpty, IsNumber, IsOptional } from "class-validator";

export class NoteshareDto {
    @IsNumber()
    @IsOptional()
    id?: number;

    @IsNumber()
    @IsNotEmpty()
    role: number;

    @IsNumber()
    @IsNotEmpty()
    usuario: number;
    
    @IsNotEmpty()
    note: number;
}