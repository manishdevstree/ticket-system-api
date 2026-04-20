import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Tickets } from './entities/ticket.entity';
import { Like, Repository } from 'typeorm';
import { log } from 'console';
import { User } from '../users/users.service';
import { Users } from '../users/entities/user.entity';

export type TicketStatus =
    | 'OPEN'
    | 'IN_PROGRESS'
    | 'RESOLVED'
    | 'CLOSED';

export interface Ticket {
    id: number;
    title: string;
    description: string;
    // createdBy: number;
    status: TicketStatus;
    assignedTo?: number;
}

@Injectable()
export class TicketsService {
    constructor(
        @InjectRepository(Tickets)
        private ticketRepo: Repository<Tickets>,
        @InjectRepository(Users) // ✅ MUST be here
  private userRepo: Repository<Users>,
    ) { }

 async create(dto: CreateTicketDto, userId: number) {
  const user = await this.userRepo.findOne({
    where: { id: userId },
  });

  if (!user) throw new Error('User not found');

  const ticket = this.ticketRepo.create({
    ...dto,
    createdBy: user,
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
    where: { createdBy: { id: userId } },
    relations: ['createdBy'],
  });
}

    async findAll(
        page: number,
        limit: number,
        status?: string,
        createdBy?: number,
        search?: string,
    ) {
        const where: any = {};

        // ✅ status filter
        if (status) {
            where.status = status;
        }

        // ✅ createdBy filter
        if (createdBy) {
            where.createdBy = { id: createdBy };
        }

        let whereCondition: any = where;

        // 🔍 search in title + description
        if (search) {
            whereCondition = [
                {
                    ...where,
                    title: Like(`%${search}%`),
                },
                {
                    ...where,
                    description: Like(`%${search}%`),
                },
            ];
        }

        const [data, total] = await this.ticketRepo.findAndCount({
            where: whereCondition,
            relations: ['createdBy', 'assignedTo'],
            skip: (page - 1) * limit,
            take: limit,
        });

        return {
            data,
            total,
            page,
            limit,
        };
    }
}