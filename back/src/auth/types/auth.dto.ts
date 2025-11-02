import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, maxLength, MaxLength, MinLength } from "class-validator";

export class LoginDTO {

    @ApiProperty({ example: "admin01" })
    @MaxLength(16)
    @MinLength(3)
    @IsNotEmpty()
    @IsString()
    login: string;

    @ApiProperty({ example: "admin01" })
    @MaxLength(16)
    @MinLength(3)
    @IsNotEmpty()
    @IsString()
    password: string;
}

export class TokenStringDTO {
    @ApiProperty({ example: "Token" })
    @IsNotEmpty()
    @IsString()
    token: string;
}

export class NewPassword_OldPassword_DTO {
    @ApiProperty({ example: Math.random().toString(36).substring(4), description: "Foydalanuvchining yangi paroli" })
    @MaxLength(16)
    // @MinLength(8)
    @IsNotEmpty()
    @IsString()
    newpassword: string;

    @ApiProperty({ example: Math.random().toString(36).substring(4), description: "Foydalanuvchining eski paroli" })
    @MaxLength(16)
    @MinLength(1)
    @IsNotEmpty()
    @IsString()
    oldpassword: string;
}