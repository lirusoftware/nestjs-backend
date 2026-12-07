import { Inject, Injectable } from '@nestjs/common';
import { TOKEN_VERIFIER, type TokenVerifier } from '../../domain/token-verifier.js';
import type { CurrentUser } from '../../../../shared/auth/current-user.js';

@Injectable()
export class VerifyTokenUseCase {
  constructor(
    @Inject(TOKEN_VERIFIER)
    private readonly tokenVerifier: TokenVerifier,
  ) {}

  execute(token: string): Promise<CurrentUser> {
    return this.tokenVerifier.verify(token);
  }
}