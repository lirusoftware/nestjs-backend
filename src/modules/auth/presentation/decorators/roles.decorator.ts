import { SetMetadata } from '@nestjs/common';
import type { Role } from '../../../../shared/auth/role.enum.js';

export const ROLES = 'roles';
export const Roles = (...roles: Role[]) => SetMetadata(ROLES, roles);