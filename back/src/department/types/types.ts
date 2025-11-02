import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsUUID, MaxLength, MinLength } from "class-validator";

export class CreateDepartmentDTO {
    @ApiProperty({ example: `Department_Name_${Math.trunc(Math.random() * 1000)}` })
    @MaxLength(100)
    @MinLength(3)
    @IsNotEmpty()
    @IsString()
    name: string;

    @ApiProperty({ example: `Department_Description_${Math.trunc(Math.random() * 1000)}` })
    @MaxLength(100)
    @MinLength(3)
    @IsNotEmpty()
    @IsString()
    description: string;
}

export class EditDepartmentDTO {
    @ApiProperty({ example: `Department_Name_${Math.trunc(Math.random() * 1000)}` })
    @MaxLength(100)
    @MinLength(3)
    @IsString()
    name: string;

    @ApiProperty({ example: `Department_Description_${Math.trunc(Math.random() * 1000)}` })
    @MaxLength(100)
    @MinLength(3)
    @IsString()
    description: string;
}


export class UUIDDepartment {
    @ApiProperty({ example: crypto.randomUUID() })
    @IsUUID()
    @IsNotEmpty()
    @IsString()
    id: string;
}