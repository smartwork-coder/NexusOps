import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class SuperadminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const user: any = request.user; // populated by JwtAuthGuard

    if (!user || user.email !== 'smartworksetup.biz@gmail.com') {
      throw new ForbiddenException('Superadmin access required');
    }

    return true;
  }
}
