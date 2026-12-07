import type { Role } from './role.enum.js';

// Quién hace la petición. Con el login, saldrá del token:
// oid -> claim "oid", roles -> claim "roles".
export interface CurrentUser {
  oid: string;
  name: string;
  roles: Role[];
}
