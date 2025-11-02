import { HttpException, HttpStatus, Injectable, Req, Res } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity/user.entity';
import { Repository } from 'typeorm';
import { Employee } from 'src/employee/employee.entity/employee.entity';
import type { Request, Response } from 'express';

@Injectable()
export class UserService {
    constructor(@InjectRepository(User) private UserRepository: Repository<User>,
        @InjectRepository(Employee) private EmployeeRepository: Repository<Employee>
    ) { }
    async getProfile(@Req() req: Request, @Res() res: Response) {

        if (!req['user'].id) throw new HttpException({
            message: "Id belgilanmagan"
        }, HttpStatus.NOT_ACCEPTABLE)
        const userId = req['user'].id;
        try {
            const userdata = await this.UserRepository.findOne({
                where: {
                    id: userId
                },
                relations: {
                    employee: {
                        department: true
                    }
                },
                select: {
                    id: true,
                    profileImg: true,
                    username: true,
                    role: true,

                    employee: {
                        firstname: true,
                        lastname: true,
                        position: true,

                        department: {
                            name: true,
                            description: true,
                            id : true
                        }
                    }
                }
            });
            res.status(200).send({
                id: userdata?.id,
                username: userdata?.username,
                role: userdata?.role,
                profileImg: userdata?.profileImg,
                firstname: userdata?.employee?.firstname,
                lastname: userdata?.employee?.lastname,
                position: userdata?.employee?.position,
                department: userdata?.employee?.department?.name,
                departmentDescription: userdata?.employee?.department?.description,
                departmentId: userdata?.employee?.department?.id
            })
        } catch (error) {
            if (error instanceof HttpException) throw error;
            console.log(error)
            throw new HttpException({
                message: "Server Error"
            }, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

}
