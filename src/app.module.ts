import { Module } from '@nestjs/common';
import { MemoryDbModule } from './db/memory-db.module';
import { HealthModule } from './health/health.module';
import { CardsModule } from './cards/cards.module';
import { TeamsModule } from './teams/teams.module';

@Module({
  imports: [MemoryDbModule, HealthModule, CardsModule, TeamsModule],
})
export class AppModule {}
