import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  ConnectedSocket,
  MessageBody,
  WsException,
} from '@nestjs/websockets';
import { UseGuards, Logger } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { Subject } from 'rxjs';
import { WsJwtGuard } from './ws-jwt.guard';
import { RoomsService } from '../rooms/rooms.service';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
// PrismaService extends the generated PrismaClient which exposes .message

interface AuthenticatedSocket extends Socket {
  user: { sub: string; nickname: string };
}

interface InvitePayload {
  targetNickname: string;
  topicId: number;
}

interface JoinRoomPayload {
  roomId: string;
}

interface SendMessagePayload {
  roomId: string;
  content: string;
}

@WebSocketGateway({
  cors: {
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    credentials: true,
  },
  namespace: '/',
})
export class EventsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(EventsGateway.name);

  private readonly messageStream$ = new Subject<{
    roomId: string;
    userId: string;
    nickname: string;
    content: string;
  }>();

  constructor(
    private readonly roomsService: RoomsService,
    private readonly prisma: PrismaService,
    private readonly usersService: UsersService,
  ) {
    this.messageStream$.subscribe((event) => {
      this.server.to(event.roomId).emit('new-message', {
        userId: event.userId,
        nickname: event.nickname,
        content: event.content,
        timestamp: new Date().toISOString(),
      });
    });
  }

  handleConnection(client: AuthenticatedSocket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: AuthenticatedSocket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @UseGuards(WsJwtGuard)
  @SubscribeMessage('invite')
  async handleInvite(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() payload: InvitePayload,
  ) {
    const targetUser = await this.usersService.findByNickname(payload.targetNickname);
    if (!targetUser) {
      throw new WsException(`User @${payload.targetNickname} not found`);
    }

    const room = await this.roomsService.create(client.user.sub, {
      topicId: payload.topicId,
    });
    await client.join(room.id);

    this.server.emit(`invite:${targetUser.id}`, {
      roomId: room.id,
      from: client.user.nickname,
      topicId: room.topicId,
    });

    return { roomId: room.id };
  }

  @UseGuards(WsJwtGuard)
  @SubscribeMessage('join-room')
  async handleJoinRoom(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() payload: JoinRoomPayload,
  ) {
    const room = await this.roomsService.join(payload.roomId, client.user.sub);

    await client.join(payload.roomId);

    this.server.to(payload.roomId).emit('room-ready', {
      roomId: room.id,
      topicId: room.topicId,
      player1: room.player1,
      player2: room.player2,
    });

    return { roomId: room.id };
  }

  @UseGuards(WsJwtGuard)
  @SubscribeMessage('send-message')
  async handleSendMessage(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() payload: SendMessagePayload,
  ) {
    if (!payload.content?.trim()) {
      throw new WsException('Message content cannot be empty');
    }

    const message = await this.prisma.message.create({
      data: {
        roomId: payload.roomId,
        userId: client.user.sub,
        content: payload.content.trim(),
      },
    });

    this.messageStream$.next({
      roomId: payload.roomId,
      userId: client.user.sub,
      nickname: client.user.nickname,
      content: message.content,
    });

    return { id: message.id };
  }

  @UseGuards(WsJwtGuard)
  @UseGuards(WsJwtGuard)
  @SubscribeMessage('leave-room')
  async handleLeaveRoom(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() payload: JoinRoomPayload,
  ) {
    client.to(payload.roomId).emit('opponent-left', { nickname: client.user.nickname });
    await client.leave(payload.roomId);
    return { left: true };
  }

  @UseGuards(WsJwtGuard)
  @SubscribeMessage('start-game')
  handleStartGame(
    @MessageBody() payload: JoinRoomPayload,
  ) {
    this.server.to(payload.roomId).emit('game-started');
    return { started: true };
  }

  @UseGuards(WsJwtGuard)
  @SubscribeMessage('change-topic')
  handleChangeTopic(
    @MessageBody() payload: { roomId: string; topicId: number },
  ) {
    this.server.to(payload.roomId).emit('topic-changed', { topicId: payload.topicId });
    return { topicId: payload.topicId };
  }

  @SubscribeMessage('subscribe-room')
  async handleSubscribeRoom(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() payload: JoinRoomPayload,
  ) {
    await client.join(payload.roomId);
    return { subscribed: payload.roomId };
  }
}
