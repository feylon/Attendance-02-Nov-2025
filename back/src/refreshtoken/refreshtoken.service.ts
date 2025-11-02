import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RefreshToken } from './refreshtoken.entity/refreshtoken.entity';
import * as jwt from 'jsonwebtoken';
import { RefreshTokenType } from './type/typeRefreshToken';
import { User } from 'src/user/user.entity/user.entity';

@Injectable()
export class RefreshtokenService {
    constructor(
        private configService: ConfigService,
        @InjectRepository(RefreshToken)
        private refreshTokenRepository: Repository<RefreshToken>,
    ) { }

    private getRefreshTokenSecret(): string {
        // console.log(this.configService.get<string>('REFRESHTOKENSECRET') || 'dsfjknsdf')
        return this.configService.get<string>('REFRESHTOKENSECRET') || 'dsfjknsdf';
    }

    private getAcceessTokenSecret(): string {
        // console.log(this.configService.get<string>('ACCESSTOKEN') || 'rfsdvdsf')`
        return this.configService.get<string>('ACCESSTOKEN') || 'dsfjknsdf';
    }
    async getRefreshToken(payload: RefreshTokenType, user: User): Promise<{
        accessToken: string,
        refreshToken: string
    }> {
        try {
            const newAccessToken = jwt.sign(payload, this.getAcceessTokenSecret(), {
                expiresIn: '15d',
            });
            const newRefreshToken = jwt.sign(payload, this.getRefreshTokenSecret(), {
                expiresIn: '1d',
            });

            const refreshTokenEntity = this.refreshTokenRepository.create({
                token: newRefreshToken,
                user,
            });

            await this.refreshTokenRepository.save(refreshTokenEntity);

            return {
                accessToken: newAccessToken,
                refreshToken: newRefreshToken
            };
        } catch (error) {
            console.error('RefreshtokenService error:', error);
            throw new HttpException(
                { message: 'Serverda xatolik' },
                HttpStatus.INTERNAL_SERVER_ERROR,
            );
        }
    }


    checkAccessToken(AccessToken: string): any {

        try {
            const secret_key = this.getAcceessTokenSecret();
            const decode = jwt.verify(AccessToken, secret_key);

            return decode
        } catch (error) {
            // console.log(error);
            throw new HttpException({ message: "Token vaqti tugagan" }, HttpStatus.UNAUTHORIZED)
        }
    }

    async UpdateRefreshToken(token: string): Promise<{
        accessToken: string,
        refreshToken: string
    }> {
        try {

            const decode = jwt.verify(token, this.getRefreshTokenSecret());

            const existToken = await this.refreshTokenRepository.findOne({
                where: { token }
            });

            if (!existToken) throw new HttpException({ message: "Token vaqti tugagan" }, HttpStatus.UNAUTHORIZED)

            existToken.token = jwt.sign({ id: decode['id'], role: decode['role'] }, this.getRefreshTokenSecret(), {
                expiresIn: '1d',
            });
            await this.refreshTokenRepository.save(existToken);
            const newAccessToken = jwt.sign({ id: decode['id'], role: decode['role'] }, this.getAcceessTokenSecret(), {
                expiresIn: '15d',
            });

            return {
                accessToken: newAccessToken,
                refreshToken: existToken.token
            }
        } catch (error) {
            if (error instanceof HttpException) throw error;
            console.log(error);
            throw new HttpException({ message: "Token vaqti tugagan" }, HttpStatus.UNAUTHORIZED)
        }
    }

    async SignOut(token: string) {
        try {
            const checkToken = await this.refreshTokenRepository.findOne({ where: { token } });

            if (!checkToken) throw new HttpException({ message: "Token mavjud emas" }, HttpStatus.UNAUTHORIZED);
            await this.refreshTokenRepository.delete(checkToken.id);
            return { message: "Tizimdan chiqildi" }

        } catch (error) {
            if (error instanceof HttpException) throw error;
            console.log("Serverda xatolik ", error);
            throw new HttpException({
                message: "Server error"
            }, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
