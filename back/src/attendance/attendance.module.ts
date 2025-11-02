import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Attendance } from './attendance.entity/attendance.entity';
import { Employee } from 'src/employee/employee.entity/employee.entity';
import { AttendanceController } from './attendance.controller';
import { AttendanceService } from './attendance.service';

@Module({
    imports : [TypeOrmModule.forFeature([Attendance, Employee])],
    controllers : [AttendanceController],
    providers : [AttendanceService]


})
export class AttendanceModule {}
