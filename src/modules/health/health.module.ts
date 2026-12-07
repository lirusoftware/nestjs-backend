import { Module } from "@nestjs/common";
import { HealthController } from "./presentation/health.controller.js";
import { HealthUseCase } from "./application/useCases/healthUseCase.service.js";
import { HEALTH_REPOSITORY } from "./domain/repository/health.repository.js";
import { StaticHealthRepository } from "./infraestructure/repository/static-health.repository.js";


@Module({
  controllers: [HealthController],
  providers: [
    HealthUseCase,
    { provide: HEALTH_REPOSITORY, useClass: StaticHealthRepository }
  ]
})
export class HealthModule {}