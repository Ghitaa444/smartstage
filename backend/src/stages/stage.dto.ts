import { PartialType } from '@nestjs/mapped-types';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateStageDto {
  @IsString() @IsNotEmpty() @MaxLength(150) titre: string;
  @IsString() @IsNotEmpty() @MaxLength(100) entreprise: string;
  @IsString() @IsNotEmpty() @MaxLength(100) ville: string;
  @IsString() @IsNotEmpty() @MaxLength(100) domaine: string;
  @IsString() @IsNotEmpty() @MaxLength(50) duree: string;
  @IsString() @IsNotEmpty() description: string;
}

// Pour PATCH : mêmes règles, mais tous les champs sont facultatifs
export class UpdateStageDto extends PartialType(CreateStageDto) {}
