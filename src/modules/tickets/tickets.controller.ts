import { Body, Controller, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { TicketsService, TicketStatus } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';

@UseGuards(JwtAuthGuard,RolesGuard)
@Controller('tickets')
export class TicketsController {
  constructor(private ticketsService: TicketsService) {}

  @Roles('user')
  @Post()
  create(@Body() dto: CreateTicketDto,@Req() req: any,) {
    const userId:any = req.user.id;
    return this.ticketsService.create(dto, userId);
  }

  @Get()
  findAll(@Query('page') page: number = 1,
  @Query('limit') limit: number = 10,
  @Query('status') status?: string,
  @Query('createdBy') createdBy?: number,
  @Query("search") search?: string
 ) {
    return this.ticketsService.findAll(page, limit, status, createdBy,search);
  }

  @Roles('admin')
  @Patch(':id/assign/:userId')
  assign(
  @Param('id') id: string,
  @Param('userId') userId: string,
) {
  return this.ticketsService.assignTicket(+id, +userId);
}

@Roles('agent')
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
