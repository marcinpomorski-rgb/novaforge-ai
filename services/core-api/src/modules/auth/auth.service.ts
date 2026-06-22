import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../prisma/prisma.service';
import axios from 'axios';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService
  ) {}

  async handleDiscordAuth(code: string) {
    // Exchange code for Discord token
    const tokenData = await axios.post('https://discord.com/api/oauth2/token', {
      client_id: process.env.DISCORD_CLIENT_ID,
      client_secret: process.env.DISCORD_CLIENT_SECRET,
      code,
      grant_type: 'authorization_code',
      redirect_uri: process.env.DISCORD_REDIRECT_URI,
    });

    // Get user info from Discord
    const userInfo = await axios.get('https://discord.com/api/users/@me', {
      headers: { Authorization: `Bearer ${tokenData.data.access_token}` },
    });

    // Upsert user in database
    const user = await this.prisma.users.upsert({
      where: { discord_id: userInfo.data.id },
      update: { username: userInfo.data.username, email: userInfo.data.email },
      create: {
        discord_id: userInfo.data.id,
        username: userInfo.data.username,
        email: userInfo.data.email,
        avatar_url: `https://cdn.discordapp.com/avatars/${userInfo.data.id}/${userInfo.data.avatar}.png`,
      },
    });

    // Generate JWT tokens
    const token = this.jwtService.sign({ sub: user.id, discord_id: user.discord_id });
    const refreshToken = this.jwtService.sign({ sub: user.id }, { expiresIn: '30d' });

    return {
      success: true,
      data: {
        token,
        refresh_token: refreshToken,
        user,
      },
    };
  }

  async refreshToken(refreshToken: string) {
    const payload = this.jwtService.verify(refreshToken);
    const token = this.jwtService.sign({ sub: payload.sub });
    return { success: true, data: { token } };
  }
}
