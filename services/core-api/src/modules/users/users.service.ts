import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async getUserById(id: string) {
    return await this.prisma.users.findUnique({ where: { id } });
  }

  async updateUser(id: string, data: any) {
    return await this.prisma.users.update({
      where: { id },
      data,
    });
  }
}
