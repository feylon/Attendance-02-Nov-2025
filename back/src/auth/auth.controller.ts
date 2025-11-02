import { Body, Controller, Patch, Post, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDTO, NewPassword_OldPassword_DTO, TokenStringDTO } from './types/auth.dto';
import { RefreshtokenService } from 'src/refreshtoken/refreshtoken.service';
import { ApiBadRequestResponse, ApiBearerAuth, ApiBody, ApiOkResponse, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger';
import type { Request } from 'express';

@ApiTags("AUTH")
@Controller('auth')
export class AuthController {
    constructor(
        private readonly AuthService: AuthService,
        private readonly RefreshTokenService: RefreshtokenService
    ) { }

    @ApiUnauthorizedResponse({
        description: "Parol xato holatda",
        schema: {
            example: { "message": "User paroli xato" }
        }
    })
    @ApiOkResponse(
        {
            description: "Parol to'g'ri kiritlgan",
            schema: {
                example: {
                    "tokens": {
                        "accessToken": "Token",
                        "refreshToken": "Token"
                    },
                    "role": "RoleName"
                }
            }
        }
    )
    @ApiBody({ type: LoginDTO })
    @Post('login')
    LoginFunction(@Body() body: LoginDTO) {
        return this.AuthService.loginService(body)
    }

    @ApiOkResponse({
        description: "Tizimdan chiqiddi",

    })
    @ApiBearerAuth()
    @ApiBody({ type: TokenStringDTO })
    @Post('signout')
    SignOut(@Body() body: TokenStringDTO) {
        return this.RefreshTokenService.SignOut(body.token);
    }


    @ApiOkResponse({ schema: { example: { success: true, message: 'Parol yangilandi' } } })
    @ApiBadRequestResponse({ schema: { example: { message: "eski parol xato kiritilgan" } } })
    @ApiBearerAuth()
    @ApiBody({ type: NewPassword_OldPassword_DTO })
    @Patch("/changepassword")
    changePassword(@Body() body: NewPassword_OldPassword_DTO, @Req() req: Request) {
        const userId = req['user']?.id;
        return this.AuthService.ChangePassword(body, userId)
    }
}
