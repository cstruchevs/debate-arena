import { Module } from '@nestjs/common';
import { DebateService } from './debate.service';
import { AiJudgeModule } from '../ai-judge/ai-judge.module';

@Module({
  imports: [AiJudgeModule],
  providers: [DebateService],
  exports: [DebateService],
})
export class DebateModule {}
