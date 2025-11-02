import { Body, Controller, Get, HttpCode, HttpStatus, Post, Query } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { CreateDtoAttendandeDTO, CreateDtoAttendandeDTOArr, createTodayAttendancesOutDtOArr, GetAttendanceByDepartmentDTO } from './type/attendance';
import { ApiBearerAuth, ApiBody, ApiQuery, ApiTags } from '@nestjs/swagger';

@ApiTags("Davomat")
@ApiBearerAuth()
@Controller('attendance')
export class AttendanceController {
    constructor(private readonly AttendancreService: AttendanceService) { }

    @HttpCode(HttpStatus.OK) 
    @ApiBody({ type: CreateDtoAttendandeDTOArr })
    @Post('/createattendance')
    createattendance(@Body() body: CreateDtoAttendandeDTOArr) {

        return this.AttendancreService.createTodayAttendances(body)
    }
    // @ApiQuery({type : GetAttendanceByDepartmentDTO})
    @Get('/GetAttendanceByDepartment')
    GetAttendanceByDepartment(@Query() query: GetAttendanceByDepartmentDTO){
        if(!query.date) query.date = new Date().toISOString().split("T")[0];
        console.log(query)
        return this.AttendancreService.GetAttendanceByDepartment(query);
    }
    
    @Post('/createTodayAttendancesOut')
    createTodayAttendancesOut(@Body() body : createTodayAttendancesOutDtOArr){
        return this.AttendancreService.createTodayAttendancesOut(body)
    }
}
