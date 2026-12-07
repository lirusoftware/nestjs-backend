import { Inject, Injectable } from '@nestjs/common';
import { HEALTH_REPOSITORY, type HealthRepository } from '../../domain/repository/health.repository.js'

@Injectable()
export class HealthUseCase {

  public constructor(
    @Inject(HEALTH_REPOSITORY)
    private readonly healthRepository: HealthRepository
  ) {}

  public execute(): string {
    return this.healthRepository.check();
  }
}