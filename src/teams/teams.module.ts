import { Module } from '@nestjs/common';
import { MemoryDbModule } from '../db/memory-db.module';
import { TeamsService } from './teams.service';
import { TeamsController } from './teams.controller';
import { PlayersService } from '../players/players.service';
import { PlayersController } from '../players/players.controller';

@Module({
  imports: [MemoryDbModule],
  controllers: [TeamsController, PlayersController],
  providers: [TeamsService, PlayersService],
})
export class TeamsModule {}
