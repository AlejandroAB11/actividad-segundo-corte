import { Injectable, NotFoundException } from '@nestjs/common';
import { MemoryDbService } from '../db/memory-db.service';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';

@Injectable()
export class CardsService {
  constructor(private readonly db: MemoryDbService) {}
  listTypes() { return this.db.cardTypeFindMany(); }
  listCities() { return this.db.cityFindMany(); }
  findAll() { return this.db.cardFindMany(); }
  findOne(id: number) {
    const c = this.db.cardFindUnique(id);
    if (!c) throw new NotFoundException('Card not found');
    return c;
  }
  create(dto: CreateCardDto) { return this.db.cardCreate(dto); }
  update(id: number, dto: UpdateCardDto) {
    const c = this.db.cardUpdate(id, dto);
    if (!c) throw new NotFoundException('Card not found');
    return c;
  }
  remove(id: number) {
    const c = this.db.cardDelete(id);
    if (!c) throw new NotFoundException('Card not found');
    return { deleted: true };
  }
}
