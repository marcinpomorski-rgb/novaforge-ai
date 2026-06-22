import { Controller, Post, Get, Body, UseGuards, Param } from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('tickets')
export class TicketsController {
  constructor(private ticketsService: TicketsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async createTicket(@CurrentUser() user, @Body() ticketData: any) {
    const ticket = await this.ticketsService.createTicket(user.userId, ticketData);
    return { success: true, data: ticket };
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  async getUserTickets(@CurrentUser() user) {
    const tickets = await this.ticketsService.getUserTickets(user.userId);
    return { success: true, data: tickets };
  }
}
