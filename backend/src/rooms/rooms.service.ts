import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRoomDto } from './dto/create-room.dto';

@Injectable()
export class RoomsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(player1Id: string, dto: CreateRoomDto) {
    return this.prisma.room.create({
      data: {
        player1Id,
        topicId: dto.topicId,
      },
      include: { player1: { select: { id: true, nickname: true } } },
    });
  }

  async join(roomId: string, player2Id: string) {
    const room = await this.prisma.room.findUnique({ where: { id: roomId } });
    if (!room) throw new NotFoundException('Room not found');
    if (room.status !== 'WAITING') throw new ForbiddenException('Room is not open');
    if (room.player1Id === player2Id) throw new ForbiddenException('Cannot join your own room');

    return this.prisma.room.update({
      where: { id: roomId },
      data: { player2Id, status: 'ACTIVE' },
      include: {
        player1: { select: { id: true, nickname: true } },
        player2: { select: { id: true, nickname: true } },
      },
    });
  }

  async findById(roomId: string) {
    return this.prisma.room.findUnique({
      where: { id: roomId },
      include: {
        player1: { select: { id: true, nickname: true } },
        player2: { select: { id: true, nickname: true } },
        messages: {
          orderBy: { createdAt: 'asc' },
          include: { user: { select: { id: true, nickname: true } } },
        },
      },
    });
  }
}
