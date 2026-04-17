import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Tickets } from './entities/ticket.entity';
import { Repository } from 'typeorm';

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
    constructor(
        @InjectRepository(Tickets)
        private ticketRepo: Repository<Ticket>,
    ) { }

    async create(dto: CreateTicketDto) {
        const ticket = this.ticketRepo.create({
            title: dto.title,
            description: dto.description,
            createdBy: { id: dto.createdBy } as any,
        });

        return this.ticketRepo.save(ticket);
    }

    async assignTicket(ticketId: number, userId: number) {
        const ticket = await this.ticketRepo.findOneBy({ id: ticketId });

        if (!ticket) {
            throw new NotFoundException('Ticket not found');
        }

        ticket.assignedTo = { id: userId } as any; // ✅ relation
        ticket.status = 'IN_PROGRESS';

        return this.ticketRepo.save(ticket);
    }

    updateStatus(ticketId: number, status: TicketStatus) {
        return this.ticketRepo.update(ticketId, { status });
    }

    findById(ticketId: number) {
        return this.ticketRepo.findOneBy({ id: ticketId });
    }

    findByUser(userId: number) {
        return this.ticketRepo.find({
            where: { createdBy: userId },
        });
    }

    findAll() {
        return this.ticketRepo.find({
            relations: ['createdBy', 'assignedTo'],
        });

    }
}