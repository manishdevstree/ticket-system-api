
import { Exclude } from 'class-transformer';
import { Tickets } from 'src/modules/tickets/entities/ticket.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';


export type Role = 'admin' | 'agent' | 'user';

@Entity()
export class Users {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  role: Role;

  @Exclude()
  @Column()
  password: string;

  @OneToMany(() => Tickets, (ticket) => ticket.createdBy)
  tickets: Tickets[];
}