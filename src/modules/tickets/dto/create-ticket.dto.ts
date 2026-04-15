/* eslint-disable prettier/prettier */
// modules/tickets/dto/create-ticket.dto.ts
import { IsString, IsNumber } from 'class-validator';

export class CreateTicketDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsNumber()
  createdBy: number;
}
