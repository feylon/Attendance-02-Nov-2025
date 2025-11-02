import { Module } from '@nestjs/common';
import { EmployeeController } from './employee.controller';
import { EmployeeService } from './employee.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Employee } from './employee.entity/employee.entity';
import { User } from 'src/user/user.entity/user.entity';
import { Department } from 'src/department/department.entity/department.entity';

@Module({
  imports : [TypeOrmModule.forFeature([Employee, User, Department])],
  controllers: [EmployeeController],
  providers: [EmployeeService]
})
export class EmployeeModule {}
