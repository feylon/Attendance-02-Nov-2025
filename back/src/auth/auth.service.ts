import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { User } from 'src/user/user.entity/user.entity';
import { Employee } from 'src/employee/employee.entity/employee.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RefreshToken } from 'src/refreshtoken/refreshtoken.entity/refreshtoken.entity';
import { LoginDTO, NewPassword_OldPassword_DTO } from './types/auth.dto';
import * as bcrypt from "bcrypt"
import { ConfigService } from "@nestjs/config"
import { RefreshtokenService } from 'src/refreshtoken/refreshtoken.service';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User) private readonly UserRepository: Repository<User>,
        @InjectRepository(Employee) private EmployeeRepository: Repository<Employee>,
        @InjectRepository(RefreshToken) private RefreshToken: Repository<RefreshToken>,
        private readonly RefreshtokenService: RefreshtokenService

    ) { }

    async checkHash(password: string, hash: string): Promise<boolean> {
        const check = await bcrypt.compare(password, hash);
        return check;
    }

    async loginService(body: LoginDTO) {
        const { login, password } = body;
        try {
            const user = await this.UserRepository.findOne({
                where: {
                    username: login,
                },
                relations: {
                    employee: true
                },
                select: {
                    id: true,
                    role: true,
                    password_hash: true,
                    employee: {}
                },

            });
            // console.log(user)
            if (!user) throw new HttpException({
                message: "User topilmadi"
            }, HttpStatus.UNAUTHORIZED);

            const result = await this.checkHash(password, user.password_hash);
            if (!result) throw new HttpException({
                message: "User paroli xato"
            }, HttpStatus.UNAUTHORIZED);


            const tokens = await this.RefreshtokenService.getRefreshToken({ id: user.id, role: user.role }, user);
            return { tokens};
        } catch (error) {
            if (error instanceof HttpException)
                throw error;
            console.log(error)
            throw new HttpException({
                message: "Server error"
            }, HttpStatus.INTERNAL_SERVER_ERROR)
        }
    }

    async ChangePassword(data: NewPassword_OldPassword_DTO, id: string) {
        const { newpassword, oldpassword } = data;
       
        try {
            const user = await this.UserRepository.findOne({ where: { id: id } });
            if (!user) throw new HttpException({ message: "User Topilmadi" }, HttpStatus.NOT_FOUND);

            const isMatch = await this.checkHash(oldpassword, user.password_hash);
            if (!isMatch) throw new HttpException({ message: "eski parol xato kiritilgan" }, HttpStatus.BAD_REQUEST);
            user.password_hash = newpassword;
            await this.UserRepository.save(user);
            return { success: true, message: 'Parol yangilandi' }


        } catch (error) {
            if (error instanceof HttpException) throw error;
            console.log(error);
            throw new HttpException({
                message: "Server error"
            }, HttpStatus.INTERNAL_SERVER_ERROR)
        }

    }
}