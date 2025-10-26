import { Injectable } from '@nestjs/common';

export interface CardType { id: number; name: string; }
export interface City { id: number; name: string; }
export interface Card {
  id: number;
  name: string;
  typeId: number;
  powerLevel: number;
  cityId: number;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export type Confederation = 'CONMEBOL'|'CONCACAF'|'UEFA'|'AFC'|'CAF'|'OFC';

export interface Team {
  id: number;
  country: string;
  confederation: Confederation;
  worldCups: number;
  crestUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Player {
  id: number;
  teamId: number;
  name: string;
  age: number;
  club: string;
  imageUrl?: string;
  dribling: number;
  velocidad: number;
  regate: number;
  createdAt: string;
  updatedAt: string;
}

type SeqKeys = 'cardTypes'|'cities'|'cards'|'teams'|'players';

@Injectable()
export class MemoryDbService {
  private cardTypes: CardType[] = [];
  private cities: City[] = [];
  private cards: Card[] = [];
  private teams: Team[] = [];
  private players: Player[] = [];
  private seq: Record<SeqKeys, number> = { cardTypes: 0, cities: 0, cards: 0, teams: 0, players: 0 };

  constructor() {
    const now = this.now();
    this.cardTypes = [
      { id: 1, name: 'Aire' }, { id: 2, name: 'Tierra' }, { id: 3, name: 'Fuego' },
      { id: 4, name: 'Agua' }, { id: 5, name: 'Luz' }, { id: 6, name: 'Oscuridad' }
    ];
    this.cities = [
      { id: 1, name: 'Barranquilla' }, { id: 2, name: 'Bogotá' },
      { id: 3, name: 'Medellín' }, { id: 4, name: 'Cartagena' }
    ];
    this.cards = [
      { id: 1, name: 'Cóndor del Viento', typeId: 1, powerLevel: 78, cityId: 1, imageUrl: 'https://picsum.photos/seed/condor/300/400', createdAt: now, updatedAt: now },
      { id: 2, name: 'Gólem Andino', typeId: 2, powerLevel: 85, cityId: 2, imageUrl: 'https://picsum.photos/seed/golem/300/400', createdAt: now, updatedAt: now }
    ];
    this.teams = [
      { id: 1, country: 'Colombia', confederation: 'CONMEBOL', worldCups: 0, crestUrl: 'https://picsum.photos/seed/col/120', createdAt: now, updatedAt: now },
      { id: 2, country: 'Argentina', confederation: 'CONMEBOL', worldCups: 3, crestUrl: 'https://picsum.photos/seed/arg/120', createdAt: now, updatedAt: now }
    ];
    this.players = [
      { id: 1, teamId: 1, name: 'Luis Díaz', age: 27, club: 'Liverpool', imageUrl: 'https://picsum.photos/seed/ld/200', dribling: 90, velocidad: 92, regate: 90, createdAt: now, updatedAt: now },
      { id: 2, teamId: 2, name: 'Lionel Messi', age: 37, club: 'Inter Miami', imageUrl: 'https://picsum.photos/seed/lm/200', dribling: 95, velocidad: 80, regate: 95, createdAt: now, updatedAt: now }
    ];
    this.seq.cardTypes = this.initSeq(this.cardTypes);
    this.seq.cities = this.initSeq(this.cities);
    this.seq.cards = this.initSeq(this.cards);
    this.seq.teams = this.initSeq(this.teams);
    this.seq.players = this.initSeq(this.players);
  }

  private now() { return new Date().toISOString(); }
  private initSeq<T extends { id: number }>(arr: T[]) { return arr.reduce((m, x) => x.id > m ? x.id : m, 0); }
  private nextId(bucket: SeqKeys) { this.seq[bucket] += 1; return this.seq[bucket]; }

  cardTypeFindMany() { return this.cardTypes.slice(); }
  cityFindMany() { return this.cities.slice(); }

  cardFindMany() { return this.cards.slice(); }
  cardFindUnique(id: number) { return this.cards.find(x => x.id === id); }
  cardCreate(data: Omit<Card,'id'|'createdAt'|'updatedAt'>) {
    const item: Card = { id: this.nextId('cards'), createdAt: this.now(), updatedAt: this.now(), ...data };
    this.cards.push(item);
    return item;
  }
  cardUpdate(id: number, data: Partial<Card>) {
    const i = this.cards.findIndex(x => x.id === id);
    if (i < 0) return undefined;
    this.cards[i] = { ...this.cards[i], ...data, updatedAt: this.now() };
    return this.cards[i];
  }
  cardDelete(id: number) {
    const i = this.cards.findIndex(x => x.id === id);
    if (i < 0) return undefined;
    const [deleted] = this.cards.splice(i, 1);
    return deleted;
  }

  teamFindMany() { return this.teams.slice(); }
  teamFindUnique(id: number) { return this.teams.find(x => x.id === id); }
  teamCreate(data: Omit<Team,'id'|'createdAt'|'updatedAt'>) {
    const item: Team = { id: this.nextId('teams'), createdAt: this.now(), updatedAt: this.now(), ...data };
    this.teams.push(item);
    return item;
  }
  teamUpdate(id: number, data: Partial<Team>) {
    const i = this.teams.findIndex(x => x.id === id);
    if (i < 0) return undefined;
    this.teams[i] = { ...this.teams[i], ...data, updatedAt: this.now() };
    return this.teams[i];
  }
  teamDelete(id: number) {
    const i = this.teams.findIndex(x => x.id === id);
    if (i < 0) return undefined;
    const [deleted] = this.teams.splice(i, 1);
    return deleted;
  }

  playerFindMany(teamId?: number) { return teamId ? this.players.filter(p => p.teamId === teamId) : this.players.slice(); }
  playerFindUnique(id: number) { return this.players.find(x => x.id === id); }
  playerCreate(data: Omit<Player,'id'|'createdAt'|'updatedAt'>) {
    const item: Player = { id: this.nextId('players'), createdAt: this.now(), updatedAt: this.now(), ...data };
    this.players.push(item);
    return item;
  }
  playerUpdate(id: number, data: Partial<Player>) {
    const i = this.players.findIndex(x => x.id === id);
    if (i < 0) return undefined;
    this.players[i] = { ...this.players[i], ...data, updatedAt: this.now() };
    return this.players[i];
  }
  playerDelete(id: number) {
    const i = this.players.findIndex(x => x.id === id);
    if (i < 0) return undefined;
    const [deleted] = this.players.splice(i, 1);
    return deleted;
  }
}
