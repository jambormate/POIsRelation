import { IsString, Min } from "class-validator";

export class CreatePoitypeDto {
    @IsString()
    @Min(2)
    type: string
}
