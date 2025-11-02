import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Attendance } from './attendance.entity/attendance.entity';
import { Between, IsNull, Not, Repository } from 'typeorm';
import { Employee } from 'src/employee/employee.entity/employee.entity';
import { DataSource } from 'typeorm';
import { attendance_status, CreateDtoAttendandeDTO, CreateDtoAttendandeDTOArr, createTodayAttendancesOutDtOArr, GetAttendanceByDepartmentDTO } from './type/attendance';
import { isNull } from 'util';

@Injectable()
export class AttendanceService {
    constructor(
        @InjectRepository(Attendance)
        private readonly attendanceRepository: Repository<Attendance>,

        @InjectRepository(Employee)
        private readonly employeeRepository: Repository<Employee>,

        private readonly dataSource: DataSource
    ) { }


    async createTodayAttendances(data: CreateDtoAttendandeDTOArr) {

        try {
            const targetDate = new Date();
            const start = new Date(targetDate);
            start.setHours(0, 0, 0, 0);

            const end = new Date(targetDate);
            end.setHours(23, 59, 59, 999);

            const today = new Date();
            const todayDate = `${(new Date()).getDate()}-${(new Date()).getMonth()}-${(new Date()).getFullYear()}`;
            await this.dataSource.transaction(async (manager,) => {
                for (const item of data.arr) {
                    const employee = await manager.findOne(Employee, {
                        where: { id: item.employeeId, delete: false },
                    });

                    if (!employee) {
                        throw new HttpException(
                            { message: 'Foydalanuvchi topilmadi' },
                            HttpStatus.NOT_FOUND,
                        );
                    }

                    const existing = await manager.findOne(Attendance, {
                        relations: { employee: true },
                        where: {
                            employee: { id: item.employeeId },
                            check_in: Between(start, end),
                        }
                    });
                    const existingTime = `${existing?.check_in.getDate()}-${existing?.check_in.getMonth()}-${existing?.check_in.getFullYear()}`
                    console.log("Time : ", existingTime)
                    //  existing?.check_in
                    if (existingTime == todayDate) {
                        throw new HttpException(
                            { message: `Xodim ${existingTime} kunda davomatdan o'tgan` },
                            HttpStatus.CONFLICT,
                        );
                    }

                    const attendance = manager.create(Attendance, {
                        check_in: today,
                        check_out: null,
                        status: item.status,
                        reason: item.reason,
                        employee,
                    });

                    await manager.save(attendance);
                }
            });

            // transaction muvaffaqiyatli tugasa
            return { success: true, message: 'Bugungi davomat saqlandi' };
        } catch (error) {
            if (error instanceof HttpException) throw error;


            console.log("Transaction error", error);
            throw new HttpException({ message: "Server error" }, HttpStatus.INTERNAL_SERVER_ERROR)

        }
    }


    async GetAttendanceByDepartment(body: GetAttendanceByDepartmentDTO) {
        const { id, date } = body;
        const target = new Date(date);
        const startTime = new Date(target);
        startTime.setHours(0, 0, 0, 0);

        const endTime = new Date(target);
        endTime.setHours(23, 59, 59, 999);
        try {
            const data = this.attendanceRepository.find({
                relations: ["employee", "employee.department"],
                where: {
                    employee: {
                        delete: false,
                        department: {
                            id: id
                        },

                    },
                    check_out: IsNull(),
                    check_in: Between(startTime, endTime)

                },
                select: {
                    id: true,
                    check_in: true,
                    status: true,
                    reason: true,
                    employee: {
                        firstname: true,
                        lastname: true,
                        position: true,
                        id: true,
                        department: {
                            name: true,
                            description: true,
                            id: true,
                        }

                    }
                }
            });
            return data;
        } catch (error) {
            console.log("Server Error", error);
            throw new HttpException({ message: "Server error" }, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }



  async createTodayAttendancesOut(body: createTodayAttendancesOutDtOArr) {
    try {
        const start = new Date();
        start.setHours(0, 0, 0, 0);

        const end = new Date();
        end.setHours(23, 59, 59, 999);

        await this.dataSource.transaction(async (manager) => {
            await Promise.all(
                body.arr.map(async (item) => {
                    const existAttendance = await manager.findOne(Attendance, {
                        relations: { employee: true },
                        where: {
                            check_in: Between(start, end),
                            status: attendance_status.present,
                            check_out: IsNull(),
                            employee: { id: item.userId }
                        }
                    });

                    if (!existAttendance) {
                        throw new HttpException(
                            { message: "Bugun uchun check_in topilmadi" },
                            HttpStatus.NOT_FOUND
                        );
                    }

                    existAttendance.check_out = new Date();
                    await manager.save(Attendance, existAttendance);
                })
            );
        });

        return { message: "Barcha check_out ma'lumotlari saqlandi" };

    } catch (error) {
        if (error instanceof HttpException) throw error;
        console.error(error);
        throw new HttpException(
            { message: "Serverda xatolik yuz berdi" },
            HttpStatus.INTERNAL_SERVER_ERROR
        );
    }
}


}
