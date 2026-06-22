import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class TicketsService {
  constructor(private prisma: PrismaService) {}

  async createTicket(userId: string, ticketData: any) {
    const ticketNumber = `TKT-${Date.now()}`;
    return await this.prisma.tickets.create({
      data: {
        user_id: userId,
        ticket_number: ticketNumber,
        ...ticketData,
      },
    });
  }

  async getUserTickets(userId: string) {
    return await this.prisma.tickets.findMany({
      where: { user_id: userId },
      orderBy: { created_at: 'desc' },
    });
  }
}
