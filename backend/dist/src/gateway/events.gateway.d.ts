import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { RoomsService } from '../rooms/rooms.service';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
interface AuthenticatedSocket extends Socket {
    user: {
        sub: string;
        nickname: string;
    };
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
export declare class EventsGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private readonly roomsService;
    private readonly prisma;
    private readonly usersService;
    server: Server;
    private readonly logger;
    private readonly messageStream$;
    constructor(roomsService: RoomsService, prisma: PrismaService, usersService: UsersService);
    handleConnection(client: AuthenticatedSocket): void;
    handleDisconnect(client: AuthenticatedSocket): void;
    handleInvite(client: AuthenticatedSocket, payload: InvitePayload): Promise<{
        roomId: string;
    }>;
    handleJoinRoom(client: AuthenticatedSocket, payload: JoinRoomPayload): Promise<{
        roomId: string;
    }>;
    handleSendMessage(client: AuthenticatedSocket, payload: SendMessagePayload): Promise<{
        id: string;
    }>;
    handleSubscribeRoom(client: AuthenticatedSocket, payload: JoinRoomPayload): Promise<{
        subscribed: string;
    }>;
}
export {};
