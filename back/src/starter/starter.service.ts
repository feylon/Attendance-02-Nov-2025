import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Department } from 'src/department/department.entity/department.entity';
import { CreateDepartmentDTO } from 'src/department/types/types';
import { Repository } from 'typeorm';

@Injectable()
export class StarterService {
    constructor(@InjectRepository(Department) private DepartmentRepository: Repository<Department>) { }

    async getStarter() {
        try {
            const NewData = this.DepartmentRepository.create({
                description: "Boshlang'ich ma'lumot uchun",
                name: "Rahbariyat",
                employees: [
                    {
                        firstname: "Jamshid",
                        lastname: "Ergashev",
                        position: "Superadmin Position",
                        user: {
                            username: "admin01",
                            password_hash: "admin01",
                            role: 'superadmin',

                        }
                    }
                ]
            });
            const savedData = await this.DepartmentRepository.save(NewData);
            return savedData;

        } catch (error) {
            if (error.code == '23505') throw new HttpException({
                message: "Bu ma'lumotlar allaqachon mavjud"
            }, HttpStatus.CONFLICT)
            console.log(error);
            throw new HttpException({
                data: "Xatolik yuz berdi"
            }, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

}
