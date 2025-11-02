import { ApiProperty } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { isNotEmpty, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, MaxLength, Min, MinLength, minLength } from "class-validator";

export class createEmployeeUserDTO {
    @ApiProperty({ example: "Abdullayev" })
    @MaxLength(15)
    @MinLength(3)
    @IsNotEmpty()
    @IsString()
    firstname: string;

    @ApiProperty({ example: "Abdulla" })
    @MaxLength(15)
    @MinLength(3)
    @IsNotEmpty()
    @IsString()
    lastname: string;

    @ApiProperty({ example: `Bo'lim_${Math.trunc(Math.random() * 10000)}` })
    @MaxLength(15)
    @MinLength(3)
    @IsNotEmpty()
    @IsString()
    position: string;

    @ApiProperty({ example: `Username_${Math.trunc(Math.random() * 10000)}` })
    @MaxLength(15)
    @MinLength(3)
    @IsNotEmpty()
    @IsString()
    username: string;

    @ApiProperty({ example: `${Math.random().toString(36).substring(4)}` })
    @MaxLength(15)
    @MinLength(3)
    @IsNotEmpty()
    @IsString()
    password: string;

    @ApiProperty({ example: crypto.randomUUID() })
    @IsNotEmpty()
    @IsUUID()
    @IsString()
    departmentUUID: string;
}

export class UUIDDepartment {
    @ApiProperty({ example: crypto.randomUUID() })
    @IsNotEmpty()
    @IsUUID()
    @IsString()
    id: string;
}

export class EmployeePageLimitDTO {

    @ApiProperty({ example: 1 })
    @Transform(({ value }) => value ? Number(value) : 1)
    @Min(1)
    @IsNumber()
    @IsNotEmpty()
    page: number = 1;


    @ApiProperty({ example: 10 })
    @Transform(({ value }) => value ? Number(value) : 10)
    @Min(1)
    @IsNumber()
    @IsNotEmpty()
    limit: number = 10;

    @ApiProperty({ example: crypto.randomUUID(), required: false })
    @IsUUID()
    @IsString()
    @IsOptional()
    departmentUUID?: string
}