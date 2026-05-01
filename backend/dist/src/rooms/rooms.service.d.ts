import { PrismaService } from '../prisma/prisma.service';
import { CreateRoomDto } from './dto/create-room.dto';
export declare class RoomsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(player1Id: string, dto: CreateRoomDto): Promise<{
        player1: {
            id: string;
            nickname: string;
        };
    } & {
        id: string;
        createdAt: Date;
        status: import("../../generated/prisma/enums").RoomStatus;
        topicId: number;
        player1Id: string;
        player2Id: string | null;
    }>;
    join(roomId: string, player2Id: string): Promise<{
        player1: {
            id: string;
            nickname: string;
        };
        player2: {
            id: string;
            nickname: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        status: import("../../generated/prisma/enums").RoomStatus;
        topicId: number;
        player1Id: string;
        player2Id: string | null;
    }>;
    findById(roomId: string): Promise<({
        messages: ({
            user: {
                id: string;
                nickname: string;
            };
        } & {
            id: string;
            createdAt: Date;
            content: string;
            roomId: string;
            userId: string;
        })[];
        player1: {
            id: string;
            nickname: string;
        };
        player2: {
            id: string;
            nickname: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        status: import("../../generated/prisma/enums").RoomStatus;
        topicId: number;
        player1Id: string;
        player2Id: string | null;
    }) | null>;
}
