"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var EventsGateway_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventsGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const common_1 = require("@nestjs/common");
const socket_io_1 = require("socket.io");
const rxjs_1 = require("rxjs");
const ws_jwt_guard_1 = require("./ws-jwt.guard");
const rooms_service_1 = require("../rooms/rooms.service");
const prisma_service_1 = require("../prisma/prisma.service");
const users_service_1 = require("../users/users.service");
let EventsGateway = EventsGateway_1 = class EventsGateway {
    roomsService;
    prisma;
    usersService;
    server;
    logger = new common_1.Logger(EventsGateway_1.name);
    messageStream$ = new rxjs_1.Subject();
    constructor(roomsService, prisma, usersService) {
        this.roomsService = roomsService;
        this.prisma = prisma;
        this.usersService = usersService;
        this.messageStream$.subscribe((event) => {
            this.server.to(event.roomId).emit('new-message', {
                userId: event.userId,
                nickname: event.nickname,
                content: event.content,
                timestamp: new Date().toISOString(),
            });
        });
    }
    handleConnection(client) {
        this.logger.log(`Client connected: ${client.id}`);
    }
    handleDisconnect(client) {
        this.logger.log(`Client disconnected: ${client.id}`);
    }
    async handleInvite(client, payload) {
        const targetUser = await this.usersService.findByNickname(payload.targetNickname);
        if (!targetUser) {
            throw new websockets_1.WsException(`User @${payload.targetNickname} not found`);
        }
        const room = await this.roomsService.create(client.user.sub, {
            topicId: payload.topicId,
        });
        this.server.emit(`invite:${targetUser.id}`, {
            roomId: room.id,
            from: client.user.nickname,
            topicId: room.topicId,
        });
        return { roomId: room.id };
    }
    async handleJoinRoom(client, payload) {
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
    async handleSendMessage(client, payload) {
        if (!payload.content?.trim()) {
            throw new websockets_1.WsException('Message content cannot be empty');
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
    async handleSubscribeRoom(client, payload) {
        await client.join(payload.roomId);
        return { subscribed: payload.roomId };
    }
};
exports.EventsGateway = EventsGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], EventsGateway.prototype, "server", void 0);
__decorate([
    (0, common_1.UseGuards)(ws_jwt_guard_1.WsJwtGuard),
    (0, websockets_1.SubscribeMessage)('invite'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], EventsGateway.prototype, "handleInvite", null);
__decorate([
    (0, common_1.UseGuards)(ws_jwt_guard_1.WsJwtGuard),
    (0, websockets_1.SubscribeMessage)('join-room'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], EventsGateway.prototype, "handleJoinRoom", null);
__decorate([
    (0, common_1.UseGuards)(ws_jwt_guard_1.WsJwtGuard),
    (0, websockets_1.SubscribeMessage)('send-message'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], EventsGateway.prototype, "handleSendMessage", null);
__decorate([
    (0, common_1.UseGuards)(ws_jwt_guard_1.WsJwtGuard),
    (0, websockets_1.SubscribeMessage)('subscribe-room'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], EventsGateway.prototype, "handleSubscribeRoom", null);
exports.EventsGateway = EventsGateway = EventsGateway_1 = __decorate([
    (0, websockets_1.WebSocketGateway)({
        cors: { origin: '*', credentials: true },
        namespace: '/',
    }),
    __metadata("design:paramtypes", [rooms_service_1.RoomsService,
        prisma_service_1.PrismaService,
        users_service_1.UsersService])
], EventsGateway);
//# sourceMappingURL=events.gateway.js.map