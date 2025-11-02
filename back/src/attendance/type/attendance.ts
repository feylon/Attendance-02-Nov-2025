import { ApiProperty } from "@nestjs/swagger";
import { Transform, Type } from "class-transformer";
import { IsArray, isArray, IsDateString, isEmpty, IsEnum, IsNotEmpty, IsOptional, IsString, IsUUID, ValidateNested } from "class-validator";
import { createEmployeeUserDTO } from "src/employee/Types/CreateEmployeeUser";

export enum attendance_status {
    // present / absent / late / holiday
    present = 'present', //hozir
    absent = 'absent', //Yo'q
    late = 'late', //Kechikdi
    holiday = 'holiday'//Bayram


}

export class CreateDtoAttendandeDTO {
    @ApiProperty({ description: 'Xodimning IDsi', example: 'a3f8b1f4-2e44-47f2-b91b-2b8a4c5fce2e' })
    @IsNotEmpty()
    @IsUUID()
    @IsString()
    employeeId: string;

    @ApiProperty({ description: 'Davomat statusi', enum: attendance_status, example: attendance_status.present })
    @IsEnum(attendance_status)
    @IsNotEmpty()
    @IsString()
    status: string;

    @ApiProperty({ description: 'Sabab', required: false, example: 'Kasallik' })
    @IsString()
    // @IsNotEmpty()
    reason?: string;
}
export class CreateDtoAttendandeDTOArr {
    @ApiProperty({ type: [CreateDtoAttendandeDTO] })
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateDtoAttendandeDTO)
    arr: CreateDtoAttendandeDTO[]
}

export class GetAttendanceByDepartmentDTO {
    @ApiProperty({
        description: "Bo'lim ID (UUID formatda)",
        example: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    })
    @IsUUID()
    @IsNotEmpty()
    id: string;

    @ApiProperty({
        description: "Qidirilayotgan sana (ISO formatda, masalan: 2025-09-25)",
        required: false,
        example: new Date().toISOString().split("T")[0],
    })
    @IsDateString()
    @Transform(({ value }) => {
        return value ?? new Date().toISOString().split("T")[0];

    })
    @IsOptional()
    date: string;
}



export class createTodayAttendancesOutDtO {

    @ApiProperty({
        description: "Foydalanuvchi ID (UUID formatda)",
        example: crypto.randomUUID(),
    })
    @IsNotEmpty()
    @IsUUID()
    @IsString()
    userId: string;
}
export class createTodayAttendancesOutDtOArr {
    @ApiProperty({
        description: "Foydalanuvchilar ro'yxati",
        type: [createTodayAttendancesOutDtO],
    })
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => createTodayAttendancesOutDtO)
    arr: createTodayAttendancesOutDtO[]
}