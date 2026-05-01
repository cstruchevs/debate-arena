import { PrismaService } from '../prisma/prisma.service';
interface CreateUserInput {
    nickname: string;
    password: string;
}
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(input: CreateUserInput): Promise<{
        id: string;
        nickname: string;
        password: string;
        createdAt: Date;
    }>;
    findById(id: string): Promise<{
        id: string;
        nickname: string;
        password: string;
        createdAt: Date;
    } | null>;
    findByNickname(nickname: string): Promise<{
        id: string;
        nickname: string;
        password: string;
        createdAt: Date;
    } | null>;
}
export {};
