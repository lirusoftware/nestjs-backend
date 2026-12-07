import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { VerifyTokenUseCase } from "./application/useCases/verify-token.use-case.js";
import { TOKEN_VERIFIER } from "./domain/token-verifier.js";
import { EntraTokenVerifier } from "./infrastructure/entra-token-verifier.js";
import { AuthController } from "./presentation/auth.controller.js";
import { JwtAuthGuard } from "./presentation/guards/jwt-auth.guard.js";
import { RolesGuard } from "./presentation/guards/roles.guard.js";

@Module({
  controllers: [AuthController],
  providers: [
    VerifyTokenUseCase,
    { provide: TOKEN_VERIFIER, useClass: EntraTokenVerifier },
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
  ]
})
export class AuthModule {}