import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { VerifyTokenUseCase } from '../../application/useCases/verify-token.use-case.js';
import type { CurrentUser } from '../../../../shared/auth/current-user.js';
import { IS_PUBLIC } from '../decorators/public.decorator.js';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly verifyToken: VerifyTokenUseCase,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // 1. ¿El método o el controller tienen @Public()?
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    // 2. Sacar el token del header
    const request = context
      .switchToHttp()
      .getRequest<{ headers: { authorization?: string }; user?: CurrentUser }>();

    const authorization = request.headers.authorization;
    if (!authorization?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Access Token no proporcionado');
    }

    request.user = await this.verifyToken.execute(authorization.slice(7));
    return true; // deja pasar al controller
  }
}