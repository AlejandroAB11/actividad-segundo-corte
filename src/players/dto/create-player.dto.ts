import { IsInt, IsOptional, IsString, IsUrl, Max, Min } from 'class-validator';

export class CreatePlayerDto {
  @IsInt() teamId!: number;
  @IsString() name!: string;
  @IsInt() @Min(12) @Max(60) age!: number;
  @IsString() club!: string;
  @IsOptional() @IsUrl() imageUrl?: string;
  @IsInt() @Min(0) @Max(99) dribling!: number;
  @IsInt() @Min(0) @Max(99) velocidad!: number;
  @IsInt() @Min(0) @Max(99) regate!: number;
}
