import { IsNumber, IsPositive, IsString, MinLength } from "class-validator";

export class CreateTownDto {

    @IsString()
    @MinLength(2)
    name: string;

    @IsNumber()
    @IsPositive()
    population: number;

    @IsNumber()
    @IsPositive()
    area: number;

}
