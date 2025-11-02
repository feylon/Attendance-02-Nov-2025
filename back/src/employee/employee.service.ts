import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Employee } from './employee.entity/employee.entity';
import { User } from 'src/user/user.entity/user.entity';
import { createEmployeeUserDTO, UUIDDepartment, EmployeePageLimitDTO } from './Types/CreateEmployeeUser';
import { Repository } from 'typeorm';
import { Department } from 'src/department/department.entity/department.entity';
import { role } from 'src/user/user.entity/user.type';
import { last } from 'rxjs';

@Injectable()
export class EmployeeService {
    constructor(
        @InjectRepository(Employee) private EmployeeRepository: Repository<Employee>,
        @InjectRepository(User) private UserRepository: Repository<User>,
        @InjectRepository(Department) private DepartmentRepository: Repository<Department>
    ) { }

    async createEmployeeUser(data: createEmployeeUserDTO) {
        console.log(data)
        try {
            const department = await this.DepartmentRepository.findOne({ where: { id: data.departmentUUID } });
            if (!department) throw new HttpException({ message: "Bo'lim topilmadi" }, HttpStatus.NOT_FOUND);
            const employee = this.EmployeeRepository.create({
                department: department,
                firstname: data.firstname,
                lastname: data.lastname,
                position: data.position,
                user: {
                    password_hash: data.password,
                    role: role.employee,
                    username: data.username,

                }
            });

            await this.EmployeeRepository.save(employee);
            return { created: true }

        } catch (error) {
            if (error instanceof HttpException) throw error;
            if (error?.code == '23505') throw new HttpException({ message: error?.detail }, HttpStatus.CONFLICT);

            console.log(error);
            throw new HttpException({ message: "Server Error" }, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    async getAllEmployees(data: EmployeePageLimitDTO) {
        const { limit, page, departmentUUID } = data;
        try {
            const [employees, count] = await this.EmployeeRepository.findAndCount({
                skip: (page - 1) * limit,
                take: limit,
                relations: { department: true },
                where: {
                    department: departmentUUID ? { id: departmentUUID } : undefined,
                },
                select: {
                    status: true,
                    firstname: true,
                    lastname: true,
                    position: true,
                    createdAt: true,
                    id: true,
                    department: {
                        id: true,
                        name: true,
                        description: true
                    }
                },
                order: {
                    createdAt: "DESC",
                    lastname: "ASC"
                }
            });
            return { employees, count, allPages: Math.ceil(count / limit), limit, page };
        } catch (error) {
            if (error instanceof HttpException) throw error;
            console.log(error);
            throw new HttpException({ message: "Server Error" }, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }


}   
