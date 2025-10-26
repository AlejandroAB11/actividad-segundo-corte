import { Injectable, NotFoundException } from '@nestjs/common';
import { MemoryDbService } from '../db/memory-db.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';

@Injectable()
export class TeamsService {
  constructor(private readonly db: MemoryDbService) {}
  findAll() { return this.db.teamFindMany(); }
  findOne(id: number) {
    const t = this.db.teamFindUnique(id);
    if (!t) throw new NotFoundException('Team not found');
    return t;
  }
  create(dto: CreateTeamDto) { return this.db.teamCreate(dto); }
  update(id: number, dto: UpdateTeamDto) {
    const t = this.db.teamUpdate(id, dto);
    if (!t) throw new NotFoundException('Team not found');
    return t;
  }
  remove(id: number) {
    const t = this.db.teamDelete(id);
    if (!t) throw new NotFoundException('Team not found');
    return { deleted: true };
  }
}
