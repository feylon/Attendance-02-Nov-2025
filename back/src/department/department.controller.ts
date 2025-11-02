import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { DepartmentService } from './department.service';
import { CreateDepartmentDTO, EditDepartmentDTO, UUIDDepartment } from './types/types';
import { ApiBearerAuth, ApiBody, ApiConflictResponse, ApiOkResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { RoleGuardGuard } from "../role-guard/role-guard.guard"

ApiTags("Bo'lim")
@Controller('department')
export class DepartmentController {
    constructor(private readonly DepartmentService: DepartmentService) { }

    @ApiConflictResponse({ description: "Avval yaratilgan", schema: { example: `'Department_Name' bu avvaldan mavjud` } })
    @ApiOkResponse({ description: "Bo'lim yaratildi", schema: { example: { department: { name: '', desctiption: '' } } } })
    @ApiBearerAuth()
    @ApiBody({ type: CreateDepartmentDTO })
    @Post('/createdepartment')
    createDepartment(@Body() body: CreateDepartmentDTO) {
        return this.DepartmentService.createDepartment(body);
    }

    @UseGuards(RoleGuardGuard)
    @ApiOkResponse({
        description: "Barcha ma'lumotlar yetib keladi", example: [
            [
                {
                    "id": "71ae0b56-f1e7-467f-bb2c-5c5c319b30df",
                    "name": "Department_Name_226",
                    "description": "Department_Description_862"
                },
                {
                    "id": "bbd0bb8a-bb70-4bfd-8594-5e99358ca3d6",
                    "name": "Department_Name_298",
                    "description": "Department_Description_425"
                },
                {
                    "id": "9918ee32-aadc-4e58-abf8-bdd674f58481",
                    "name": "Rahbariyat",
                    "description": "Boshlang'ich ma'lumot uchun"
                }
            ],
            3
        ]
    })
    @ApiBearerAuth()
    @Get("/all")
    GetAllDepartment() {
        return this.DepartmentService.GetDepartmentAll()
    }

    @ApiParam({ name: 'id', example: `${Math.trunc(Math.random() * 10)}${Math.trunc(Math.random() * 10)}18ee32-aadc-4e58-abf8-bdd674f58481` })
    @ApiBody({ type: EditDepartmentDTO })
    @ApiConflictResponse({ description: "Avval yaratilgan", schema: { example: `'Department_Name' bu avvaldan mavjud` } })
    @ApiOkResponse({ description: "Yangilash amalga oshdi", schema: { example: { message: "Update compeled" } } })
    @ApiBearerAuth()

    @UseGuards(RoleGuardGuard)
    @Patch('/updatedepartment/:id')
    UpdateDepartment(@Param() id: UUIDDepartment, @Body() body: EditDepartmentDTO) {
        return this.DepartmentService.EditDepartment(id, body);
    }

    @ApiBearerAuth()
    @ApiOkResponse({description : "Bo'limga tegishli Userlarni adminga olish"})
    @ApiParam({name : 'id', example : crypto.randomUUID(), description : "Bo'lim IDsini yozish kerak"})
    @UseGuards(RoleGuardGuard)
    @Get("/GetEmployeeBydepartment/:id")
    GetEmployeeBydepartment(@Param() id: UUIDDepartment) {
        console.log(id)
        return this.DepartmentService.GetEmployeeBydepartment(id)
    }
}
