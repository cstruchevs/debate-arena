import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.usersService.findByNickname(dto.nickname);
    if (existing) {
      throw new ConflictException('Nickname already taken');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const user = await this.usersService.create({
      nickname: dto.nickname,
      password: hashedPassword,
    });

    return this.buildTokenResponse(user.id, user.nickname);
  }

  async login(dto: LoginDto) {
    const user = await this.usersService.findByNickname(dto.nickname);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const passwordMatches = await bcrypt.compare(dto.password, user.password);
    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.buildTokenResponse(user.id, user.nickname);
  }

  private buildTokenResponse(userId: string, nickname: string) {
    const token = this.jwtService.sign({ sub: userId, nickname });
    return { access_token: token, id: userId, nickname };
  }
}
