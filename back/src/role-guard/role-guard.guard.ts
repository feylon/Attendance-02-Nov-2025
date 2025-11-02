import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { userInfo } from 'os';
import { Observable } from 'rxjs';

@Injectable()
export class RoleGuardGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {

    const request = context.switchToHttp().getRequest();
    if (request['user']?.role == 'superadmin') return true;

    return false;


  }
}
