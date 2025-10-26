import { Controller, Get, Post, Body, Param, Patch, Delete, ParseIntPipe } from '@nestjs/common';
import { TeamsService } from './teams.service';
import { PlayersService } from '../players/players.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';

@Controller('teams')
export class TeamsController {
  constructor(private readonly teams: TeamsService, private readonly players: PlayersService) {}
  @Get() findAll() { return this.teams.findAll(); }
  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.teams.findOne(id); }
  @Post() create(@Body() dto: CreateTeamDto) { return this.teams.create(dto); }
  @Patch(':id') update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTeamDto) { return this.teams.update(id, dto); }
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.teams.remove(id); }
  @Get(':id/players') listPlayers(@Param('id', ParseIntPipe) id: number) { return this.players.findAll(id); }
}
