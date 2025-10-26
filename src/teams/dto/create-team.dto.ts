import { IsIn, IsInt, IsOptional, IsString, IsUrl, Min } from 'class-validator';
import type { Confederation } from '../../db/memory-db.service';

const CONFEDS = ['CONMEBOL','CONCACAF','UEFA','AFC','CAF','OFC'] as const;

export class CreateTeamDto {
  @IsString() country!: string;
  @IsIn(CONFEDS) confederation!: Confederation;
  @IsInt() @Min(0) worldCups!: number;
  @IsOptional() @IsUrl() crestUrl?: string;
}
