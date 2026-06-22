import { Controller, Post, Get, Body, UseGuards, Param } from '@nestjs/common';
import { DiscordService } from './discord.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('discord')
export class DiscordController {
  constructor(private discordService: DiscordService) {}

  @Post('servers')
  @UseGuards(JwtAuthGuard)
  async createServer(@CurrentUser() user, @Body() serverData: any) {
    const server = await this.discordService.createServer(user.userId, serverData);
    return { success: true, data: server };
  }

  @Get('servers')
  @UseGuards(JwtAuthGuard)
  async getUserServers(@CurrentUser() user) {
    const servers = await this.discordService.getUserServers(user.userId);
    return { success: true, data: servers };
  }
}
