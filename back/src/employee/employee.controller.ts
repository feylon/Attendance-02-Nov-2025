import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { createEmployeeUserDTO, EmployeePageLimitDTO } from './Types/CreateEmployeeUser';
import { ApiBearerAuth, ApiBody, ApiConflictResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { RoleGuardGuard } from "../role-guard/role-guard.guard"

@ApiTags("Employee")
@Controller('employee')
export class EmployeeController {
    constructor(private readonly EmployeeServer: EmployeeService) { }


    @ApiBearerAuth()
    @ApiBody({ type: createEmployeeUserDTO })
    @UseGuards(RoleGuardGuard)
    @ApiOkResponse({ description: "Hammasi bajarilgan", schema: { example: { created: true } } })
    @ApiConflictResponse({ description: "Oldin band qilingan Username", schema: { example: { message: "Already exists" } } })
    @Post('/createEmployee')
    CreateEmployee(@Body() body: createEmployeeUserDTO) {
        return this.EmployeeServer.createEmployeeUser(body)
    }

    @ApiBearerAuth()
    @UseGuards(RoleGuardGuard)
    @ApiOkResponse({ description: "Hammasi bajarilgan", schema: { example: { employees: [], totalCount: 100 } } })
    @Get('/getAllEmployees')
    getAllEmployees(@Query() query: EmployeePageLimitDTO) {
        return this.EmployeeServer.getAllEmployees(query);
    }
}
