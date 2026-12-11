import { IsNumber, IsPositive, IsString, Min } from "class-validator";

export class CreateTownDto {

    @IsString()
    @Min(2)
    name: string;

    @IsNumber()
    @IsPositive()
    population: number;

    @IsNumber()
    @IsPositive()
    area: number;

}
