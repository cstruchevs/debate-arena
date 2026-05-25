import { Module } from '@nestjs/common';
import { EventsGateway } from './events.gateway';
import { WsJwtGuard } from './ws-jwt.guard';
import { RoomsModule } from '../rooms/rooms.module';
import { UsersModule } from '../users/users.module';
import { AuthModule } from '../auth/auth.module';
import { DebateModule } from '../debate/debate.module';

@Module({
  imports: [RoomsModule, UsersModule, AuthModule, DebateModule],
  providers: [EventsGateway, WsJwtGuard],
})
export class GatewayModule {}
