import { Module } from '@nestjs/common';
import { TicketsController } from './tickets.controller';
import { TicketsService } from './tickets.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tickets } from './entities/ticket.entity';
import { JwtModule } from '@nestjs/jwt';
import { Users } from '../users/entities/user.entity';

@Module({
  controllers: [TicketsController],
  providers: [TicketsService],
  imports: [TypeOrmModule.forFeature([Tickets, Users]),
  JwtModule.register({
      secret: 'mysecretkey',
    }),
],
})
export class TicketsModule {}
