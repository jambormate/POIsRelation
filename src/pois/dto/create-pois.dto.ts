import {IsInt, IsNumber, IsPositive, IsString, Max, Min, MinLength,} from 'class-validator';

export class CreatePoisDto {
  @IsString()
  @MinLength(3)
  name: string;

  @IsNumber()
  @Min(-90)
  @Max(90)
  latitude: number;

  @IsNumber()
  @Min(-180)
  @Max(180)
  longitude: number;

  @IsInt()
  @IsPositive()
  townId: number;

  @IsInt()
  @IsPositive()
  poiTypeId: number;

}
