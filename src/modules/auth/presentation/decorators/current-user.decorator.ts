import { createParamDecorator, type ExecutionContext } from '@nestjs/common';
import type { CurrentUser as AuthUser } from '../../../../shared/auth/current-user.js';

export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext) =>
    context.switchToHttp().getRequest<{ user: AuthUser }>().user,
);