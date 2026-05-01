import { Controller, Post, Get, Param, Body, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RoomsService } from './rooms.service';
import { CreateRoomDto } from './dto/create-room.dto';

interface AuthenticatedRequest extends Request {
  user: { id: string; nickname: string };
}

@ApiTags('rooms')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('rooms')
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new room (authenticated)' })
  @ApiResponse({ status: 201, description: 'Room created' })
  create(@Request() req: AuthenticatedRequest, @Body() dto: CreateRoomDto) {
    return this.roomsService.create(req.user.id, dto);
  }

  @Post(':id/join')
  @ApiOperation({ summary: 'Join an existing room (authenticated)' })
  @ApiResponse({ status: 200, description: 'Joined room' })
  @ApiResponse({ status: 403, description: 'Room not joinable' })
  @ApiResponse({ status: 404, description: 'Room not found' })
  join(@Request() req: AuthenticatedRequest, @Param('id') roomId: string) {
    return this.roomsService.join(roomId, req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get room details (authenticated)' })
  findById(@Param('id') roomId: string) {
    return this.roomsService.findById(roomId);
  }
}
