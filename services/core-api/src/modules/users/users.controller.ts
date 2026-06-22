import { Controller, Get, Put, Body, UseGuards, Param } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getCurrentUser(@CurrentUser() user) {
    const userData = await this.usersService.getUserById(user.userId);
    return { success: true, data: userData };
  }

  @Put('me')
  @UseGuards(JwtAuthGuard)
  async updateCurrentUser(@CurrentUser() user, @Body() updateData: any) {
    const updated = await this.usersService.updateUser(user.userId, updateData);
    return { success: true, data: updated };
  }
}
