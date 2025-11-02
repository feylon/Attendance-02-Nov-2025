import { HttpException, HttpStatus, Injectable, NestMiddleware, Req, Res } from '@nestjs/common';
import { RefreshtokenService } from 'src/refreshtoken/refreshtoken.service';
import type { Request, Response } from "express"

@Injectable()
export class AuthTokenMiddleware implements NestMiddleware {
  constructor(private readonly authService: RefreshtokenService) { }

  async use(@Req() req: Request, @Res() res: Response, next: () => void) {
    if (!req.headers['authorization']) throw new HttpException({ message: "Bearer token mavjud emas" }, HttpStatus.UNAUTHORIZED);
    const AccessToken = req.headers['authorization'].split('Bearer ')[1];

    if (!AccessToken) throw new HttpException({ message: "Bearer token mavjud emas" }, HttpStatus.UNAUTHORIZED);

    const decode = this.authService.checkAccessToken(AccessToken);
    req['user'] = {
      id: decode.id,
      role: decode.role
    }
    


    next();
  }
}
