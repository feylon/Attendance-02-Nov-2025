import { Body, Controller, Post } from '@nestjs/common';
import { RefreshtokenService } from './refreshtoken.service';
import { UpdateRefreshTokenDTO } from './type/typeRefreshToken';
import { ApiBody, ApiOkResponse, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger';

@ApiTags("RefreshToken")
@Controller('refreshtoken')
export class RefreshtokenController {
    constructor(private readonly RefreshtokenService: RefreshtokenService) { }

    @ApiOkResponse({
        description: "Token yangilandi", schema: {
            example: {
                accessToken: "newAccessToken",
                refreshToken: "newRefreshToken"
            }
        }
    })
    @ApiUnauthorizedResponse({
        description: "Token mavjud emas yoki token vaqti eskirgan",
        schema: {
            example: { message: "Token vaqti tugagan" }
        }
    })
    @ApiBody({ type: UpdateRefreshTokenDTO })
    @Post('/update')
    UpdateRefreshToken(@Body() body: UpdateRefreshTokenDTO) {
        return this.RefreshtokenService.UpdateRefreshToken(body.RefreshToken)
    }


}
