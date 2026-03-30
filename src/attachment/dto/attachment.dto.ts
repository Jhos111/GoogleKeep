import { IsNotEmpty, IsNumber, IsOptional } from "class-validator";

export class AttachmentDto {
  @IsOptional()
  @IsNumber()
  id?: number;

  @IsNotEmpty()
  @IsNumber()
  note_id: number;
}