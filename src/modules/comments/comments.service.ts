import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tickets } from '../tickets/entities/ticket.entity';
import { Users } from '../users/entities/user.entity';
import { Comment } from './entities/comment.entity';

@Injectable()
export class CommentsService {
    constructor(
  @InjectRepository(Comment)
  private commentRepo: Repository<Comment>,

  @InjectRepository(Tickets)
  private ticketRepo: Repository<Tickets>,

  @InjectRepository(Users)
  private userRepo: Repository<Users>,
) {}

async create(message: string, ticketId: number, userId: number) {
  const ticket = await this.ticketRepo.findOne({
    where: { id: ticketId },
  });

  if (!ticket) {
    throw new Error('Ticket not found');
  }

  const user = await this.userRepo.findOne({
    where: { id: userId },
  });

  if (!user) {
    throw new Error('User not found');
  }

  const comment = this.commentRepo.create({
    message,
    ticket,
    createdBy: user,
  });

  return this.commentRepo.save(comment);
}

async findByTicket(ticketId: number) {
  return this.commentRepo.find({
    where: {
      ticket: { id: ticketId },
    },
    relations: ['createdBy'],
  });
}
}
