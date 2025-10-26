import { Module } from '@nestjs/common';
import { CardsController } from './cards.controller';
import { CardsService } from './cards.service';
import { MemoryDbModule } from '../db/memory-db.module';

@Module({
  imports: [MemoryDbModule],
  controllers: [CardsController],
  providers: [CardsService],
})
export class CardsModule {}
