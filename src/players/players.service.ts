import { Injectable, NotFoundException } from '@nestjs/common';
import { MemoryDbService } from '../db/memory-db.service';
import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';

@Injectable()
export class PlayersService {
  constructor(private readonly db: MemoryDbService) {}
  findAll(teamId?: number) { return this.db.playerFindMany(teamId); }
  findOne(id: number) {
    const p = this.db.playerFindUnique(id);
    if (!p) throw new NotFoundException('Player not found');
    return p;
  }
  create(dto: CreatePlayerDto) { return this.db.playerCreate(dto); }
  update(id: number, dto: UpdatePlayerDto) {
    const p = this.db.playerUpdate(id, dto);
    if (!p) throw new NotFoundException('Player not found');
    return p;
  }
  remove(id: number) {
    const p = this.db.playerDelete(id);
    if (!p) throw new NotFoundException('Player not found');
    return { deleted: true };
  }
}
