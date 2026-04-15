import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { TicketsService, TicketStatus } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';

@Controller('tickets')
export class TicketsController {
  constructor(private ticketsService: TicketsService) {}

  @Post()
  create(@Body() dto: CreateTicketDto) {
    return this.ticketsService.create(dto);
  }

  @Get()
  findAll() {
    return this.ticketsService.findAll();
  }

  @Patch(':id/assign/:userId')
assign(
  @Param('id') id: string,
  @Param('userId') userId: string,
) {
  return this.ticketsService.assignTicket(+id, +userId);
}

@Patch(':id/status')
updateStatus(
  @Param('id') id: string,
  @Body() body: { status: TicketStatus },
) {
  return this.ticketsService.updateStatus(+id, body.status);
}

@Get(':id')
findOne(@Param('id') id: string) {
  return this.ticketsService.findById(+id);
}

@Get('user/:userId')
findByUser(@Param('userId') userId: string) {
  return this.ticketsService.findByUser(+userId);
}
}
