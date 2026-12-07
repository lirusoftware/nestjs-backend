import { ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { createRemoteJWKSet, jwtVerify, type JWTPayload } from 'jose';
import type { TokenVerifier } from '../domain/token-verifier.js';
import type { CurrentUser } from '../../../shared/auth/current-user.js';
import type { Role } from '../../../shared/auth/role.enum.js';
import { requireEnv } from '../../../shared/config/require-env.js';

@Injectable()
export class EntraTokenVerifier implements TokenVerifier {
  private readonly tenantId = requireEnv('TENANT_ID');
  private readonly audience = requireEnv('API_CLIENT_ID');
  private readonly issuer = `https://login.microsoftonline.com/${this.tenantId}/v2.0`;
  private readonly jwks = createRemoteJWKSet(
    new URL(`https://login.microsoftonline.com/${this.tenantId}/discovery/v2.0/keys`),
  );

  async verify(token: string): Promise<CurrentUser> {
    let payload: JWTPayload;
    try {
      ({ payload } = await jwtVerify(token, this.jwks, {
        issuer: this.issuer,
        audience: this.audience,
        algorithms: ['RS256'],
      }));
    } catch {
      throw new UnauthorizedException('Access Token inválido o expirado'); // 401
    }

    const scopes = String(payload.scp ?? '').split(' ');
    if (!scopes.includes('access_as_user')) {
      throw new ForbiddenException('No tienes permisos para este recurso'); // 403
    }

    return {
      oid: String(payload.oid),
      name: String(payload.name ?? ''),
      roles: (payload.roles ?? []) as Role[],
    };
  }
}