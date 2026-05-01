import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min, Max } from 'class-validator';

export class CreateRoomDto {
  @ApiProperty({ example: 3, description: 'Question/topic ID (1–20)' })
  @IsInt()
  @Min(1)
  @Max(20)
  topicId: number;
}
