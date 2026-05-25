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
import { WsJwtGuard } from './ws-jwt.guard';
import { RoomsService } from '../rooms/rooms.service';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
import { DebateService } from '../debate/debate.service';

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

interface StartGamePayload {
  roomId: string;
  scenarioPrompt: string;
}

interface ChangeTopicPayload {
  roomId: string;
  topicId: number;
  scenarioPrompt?: string;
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

  constructor(
    private readonly roomsService: RoomsService,
    private readonly prisma: PrismaService,
    private readonly usersService: UsersService,
    private readonly debateService: DebateService,
  ) {}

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
    const targetUser = await this.usersService.findByNickname(
      payload.targetNickname,
    );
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

    const content = payload.content.trim();

    // Notify opponent that this player submitted — content stays hidden until verdict
    client.to(payload.roomId).emit('opponent-submitted');

    const bothSubmitted = this.debateService.addMessage(
      payload.roomId,
      client.user.sub,
      client.user.nickname,
      content,
    );

    if (bothSubmitted) {
      const verdict = await this.debateService.evaluateRound(payload.roomId);
      if (verdict) {
        this.server.to(payload.roomId).emit('round-verdict', verdict);
      }
    }

    return { buffered: true };
  }

  @UseGuards(WsJwtGuard)
  @SubscribeMessage('leave-room')
  async handleLeaveRoom(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() payload: JoinRoomPayload,
  ) {
    client
      .to(payload.roomId)
      .emit('opponent-left', { nickname: client.user.nickname });
    this.debateService.clearRoom(payload.roomId);
    await client.leave(payload.roomId);
    return { left: true };
  }

  @UseGuards(WsJwtGuard)
  @SubscribeMessage('start-game')
  async handleStartGame(@MessageBody() payload: StartGamePayload) {
    const room = await this.prisma.room.findUnique({
      where: { id: payload.roomId },
      include: {
        player1: { select: { id: true, nickname: true } },
        player2: { select: { id: true, nickname: true } },
      },
    });

    if (!room?.player2)
      throw new WsException('Room not ready — opponent has not joined');

    this.debateService.initRoom(
      payload.roomId,
      room.player1.id,
      room.player1.nickname,
      room.player2.id,
      room.player2.nickname,
      payload.scenarioPrompt,
    );

    this.server.to(payload.roomId).emit('game-started');
    return { started: true };
  }

  @UseGuards(WsJwtGuard)
  @SubscribeMessage('change-topic')
  handleChangeTopic(@MessageBody() payload: ChangeTopicPayload) {
    if (payload.scenarioPrompt) {
      this.debateService.updateScenario(payload.roomId, payload.scenarioPrompt);
    }
    this.server
      .to(payload.roomId)
      .emit('topic-changed', { topicId: payload.topicId });
    return { topicId: payload.topicId };
  }

  @UseGuards(WsJwtGuard)
  @SubscribeMessage('request-end-game')
  handleRequestEndGame(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() payload: JoinRoomPayload,
  ) {
    client.to(payload.roomId).emit('opponent-wants-end-game');

    const bothAgreed = this.debateService.requestEndGame(
      payload.roomId,
      client.user.sub,
    );
    if (bothAgreed) {
      this.debateService.clearRoom(payload.roomId);
      this.server.to(payload.roomId).emit('game-ended');
    }

    return { requested: true };
  }

  @UseGuards(WsJwtGuard)
  @SubscribeMessage('restart-game')
  handleRestartGame(
    @MessageBody()
    payload: {
      roomId: string;
      topicId: number;
      scenarioPrompt: string;
    },
  ) {
    this.debateService.clearRoom(payload.roomId);
    this.server
      .to(payload.roomId)
      .emit('game-restarted', { topicId: payload.topicId });
    return { restarted: true };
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
