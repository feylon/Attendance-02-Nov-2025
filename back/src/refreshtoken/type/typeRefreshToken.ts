import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class RefreshTokenType{
id : string;
role : string;
}

export class UpdateRefreshTokenDTO{
    @ApiProperty({example : "Token"})
    @IsString()
    RefreshToken : string;
}