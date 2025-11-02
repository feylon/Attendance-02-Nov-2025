import { Controller, Get, Req, Res } from '@nestjs/common';
import { UserService } from './user.service';
import type { Request, Response } from 'express';
import { ApiBearerAuth, ApiOkResponse } from '@nestjs/swagger';

@Controller('user')
export class UserController {
    constructor(private readonly UserService: UserService) { }

    @ApiOkResponse({
        description: "Userhaqida to'liq ma'lumotlar",
        schema: {
            example: {
                id: 1001,
                username: "mkarimov",
                role: "rahbar",
                profileImg: "https://example.com/images/users/mkarimov.jpg",
                firstname: "Mirjalol",
                lastname: "Karimov",
                position: "Bosh muhandis",
                department: "Texnik bo‘lim",
                departmentDescription: "Korxonaning texnik jarayonlari va muhandislik ishlanmalariga mas’ul bo‘lim."
            }

        }
    })
    @ApiBearerAuth()
    @Get("/profile")
    GetProfile(@Req() req: Request, @Res() res: Response) {
        return this.UserService.getProfile(req, res);
    }
}
