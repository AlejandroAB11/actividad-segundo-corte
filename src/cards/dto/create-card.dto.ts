import { IsInt, IsOptional, IsString, IsUrl, Max, Min } from 'class-validator';

export class CreateCardDto {
  @IsString() name!: string;
  @IsInt() typeId!: number;
  @IsInt() @Min(1) @Max(100) powerLevel!: number;
  @IsInt() cityId!: number;
  @IsOptional() @IsUrl() imageUrl?: string;
}
