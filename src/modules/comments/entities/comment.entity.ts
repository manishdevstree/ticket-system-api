import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Tickets } from 'src/modules/tickets/entities/ticket.entity';
import { Users } from 'src/modules/users/entities/user.entity';

@Entity()
export class Comment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  message: string;

  // 👤 who wrote comment
  @ManyToOne(() => Users)
  createdBy: Users;

  // 🎫 which ticket
  @ManyToOne(() => Tickets)
  ticket: Tickets;
}