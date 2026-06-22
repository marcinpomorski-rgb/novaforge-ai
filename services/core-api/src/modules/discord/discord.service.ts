import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class DiscordService {
  constructor(private prisma: PrismaService) {}

  async createServer(userId: string, serverData: any) {
    return await this.prisma.discord_servers.create({
      data: {
        user_id: userId,
        ...serverData,
      },
    });
  }

  async getUserServers(userId: string) {
    return await this.prisma.discord_servers.findMany({
      where: { user_id: userId },
      orderBy: { created_at: 'desc' },
    });
  }
}
