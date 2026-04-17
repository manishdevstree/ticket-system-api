import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { CommentsService } from './comments.service';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('comments')
export class CommentsController {
  constructor(private commentsService: CommentsService) {}

  // 🟢 Add comment
  @Post(':ticketId')
  create(
    @Param('ticketId') ticketId: number,
    @Body('message') message: string,
    @Request() req,
  ) {
    const userId = req.user.userId; // from JWT

    return this.commentsService.create(message, ticketId, userId);
  }

  // 🔵 Get comments by ticket
  @Get(':ticketId')
  findByTicket(@Param('ticketId') ticketId: number) {
    return this.commentsService.findByTicket(ticketId);
  }
}