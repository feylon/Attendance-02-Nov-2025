import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateDepartmentDTO, EditDepartmentDTO, UUIDDepartment } from './types/types';
import { InjectRepository } from '@nestjs/typeorm';
import { Department } from './department.entity/department.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DepartmentService {
    constructor(@InjectRepository(Department) private DepartmentRepository: Repository<Department>) { }
    async createDepartment(data: CreateDepartmentDTO) {
        const { description, name } = data;
        try {
            const createdDepartment = this.DepartmentRepository.create({
                name: name,
                description: description
            });
            const savedDepartment = await this.DepartmentRepository.save(createdDepartment);
            return savedDepartment;
        } catch (error) {
            if (error?.code == '23505') throw new HttpException({
                message: `'${name}' bu avvaldan mavjud`
            }, HttpStatus.CONFLICT)
            console.log(error);
            throw new HttpException({ message: "Tizida xatolik" }, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }



    async GetDepartmentAll() {
        try {
            const departmentList = await this.DepartmentRepository.findAndCount({
                select: {
                    description: true,
                    id: true,
                    name: true
                },
                order: {
                    name: "ASC",
                }
            });

            return departmentList;
        } catch (error) {
            console.log(error);
            throw new HttpException({ message: "Tizida xatolik" }, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    async EditDepartment(id: UUIDDepartment, data: EditDepartmentDTO) {
        const { name } = data;
        console.log(id, data)
        try {
            const existDepartment = await this.DepartmentRepository.findOne({
                where: {
                    id: id.id
                }
            });
            if (!existDepartment) {
                throw new HttpException({ message: "Department topilmadi" }, HttpStatus.NOT_FOUND);
            }
            Object.assign(existDepartment, data);
            console.log('updated data ', existDepartment)
            await this.DepartmentRepository.save(existDepartment);
            return { message: "Update compeled" }
        } catch (error) {
            if (error instanceof HttpException) throw error;
            if (error?.code == '23505') throw new HttpException({
                message: `'${name}' bu avvaldan mavjud`
            }, HttpStatus.CONFLICT)
            console.log(error);
            throw new HttpException({ message: "Tizida xatolik" }, HttpStatus.INTERNAL_SERVER_ERROR);

        }
    }


    async GetEmployeeBydepartment(data: UUIDDepartment) {
        const id = data.id;
        try {
            const DepartmentEmployee = await this.DepartmentRepository.findAndCount({
                where: {
                    id: id,
                    employees: {
                        delete: false
                    }
                },
                relations: { employees: true },
                select: {
                    id: true,
                    description: true,
                    name: true,
                    employees: {
                        id: true,
                        position: true,
                        firstname: true,
                        lastname: true,
                        status: true
                    }
                }
            });
            console.log(data)
            return DepartmentEmployee;
        } catch (error) {
            console.log(error);
            throw new HttpException({ message: "Tizida xatolik" }, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
