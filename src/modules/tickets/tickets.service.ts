import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTicketDto } from './dto/create-ticket.dto';

export type TicketStatus =
  | 'OPEN'
  | 'IN_PROGRESS'
  | 'RESOLVED'
  | 'CLOSED';

export interface Ticket {
  id: number;
  title: string;
  description: string;
  createdBy: number;
  status: TicketStatus;
  assignedTo?: number; 
}

@Injectable()
export class TicketsService {
    private tickets: Ticket[] = [];

    create(dto: CreateTicketDto) {
        const ticket: Ticket = {
            id: Date.now(),
            status: 'OPEN',
            ...dto,
        };
        this.tickets.push(ticket);
        return ticket;
    }

    assignTicket(ticketId: number, userId: number) {
        const ticket = this.tickets.find(t => t.id === ticketId);

        if (!ticket) {
            throw new NotFoundException('Ticket not found');
        }

        ticket.assignedTo = userId;
        ticket.status = 'IN_PROGRESS';

        return ticket;
    }

    updateStatus(ticketId: number, status: TicketStatus) {
        const ticket = this.tickets.find(t => t.id === ticketId);

        if (!ticket) {
            throw new NotFoundException('Ticket not found');
        }

        ticket.status = status;
        return ticket;
    }

    findById(ticketId: number) {
        return this.tickets.find(t => t.id === ticketId);
    }

    findByUser(userId: number) {
        return this.tickets.filter(t => t.createdBy === userId);
    }

    findAll() {
        return this.tickets;
    }
}
