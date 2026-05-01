import { RoomsService } from './rooms.service';
import { CreateRoomDto } from './dto/create-room.dto';
interface AuthenticatedRequest extends Request {
    user: {
        id: string;
        nickname: string;
    };
}
export declare class RoomsController {
    private readonly roomsService;
    constructor(roomsService: RoomsService);
    create(req: AuthenticatedRequest, dto: CreateRoomDto): Promise<{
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
    join(req: AuthenticatedRequest, roomId: string): Promise<{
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
export {};
