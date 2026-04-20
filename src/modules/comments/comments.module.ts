import { Module } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Comment } from './entities/comment.entity';
import { Tickets } from 'src/modules/tickets/entities/ticket.entity';
import { Users } from 'src/modules/users/entities/user.entity';
import { CommentsController } from './comments.controller';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Comment, Tickets, Users]),
    AuthModule,
  ],

  providers: [CommentsService],
  controllers: [CommentsController],
})
export class CommentsModule {}