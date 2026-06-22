import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { BullModule } from '@nestjs/bull';
import { PrismaService } from './prisma/prisma.service';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { DiscordModule } from './modules/discord/discord.module';
import { MarketplaceModule } from './modules/marketplace/marketplace.module';
import { TicketsModule } from './modules/tickets/tickets.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 100,
      },
    ]),
    BullModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        redis: {
          host: configService.get('REDIS_URL') || 'localhost',
          port: 6379,
        },
      }),
    }),
    AuthModule,
    UsersModule,
    DiscordModule,
    MarketplaceModule,
    TicketsModule,
  ],
  providers: [PrismaService],
  exports: [PrismaService],
})
export class AppModule {}
