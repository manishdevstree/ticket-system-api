import { Users } from 'src/modules/users/entities/user.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';

export type TicketStatus =
  | 'OPEN'
  | 'IN_PROGRESS'
  | 'RESOLVED'
  | 'CLOSED';

@Entity()
export class Tickets {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  description: string;

  @ManyToOne(() => Users, (user) => user.tickets)
  createdBy: Users;

  @Column({
    default: 'OPEN',
  })
  status: TicketStatus;

  @ManyToOne(() => Users, { nullable: true })
  assignedTo?: Users;
}