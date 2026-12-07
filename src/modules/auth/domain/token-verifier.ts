import type { CurrentUser } from '../../../shared/auth/current-user.js';

export const TOKEN_VERIFIER = Symbol('TOKEN_VERIFIER');

export interface TokenVerifier {
  verify(token: string): Promise<CurrentUser>;
}