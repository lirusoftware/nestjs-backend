import { Injectable } from '@nestjs/common';
import { type HealthRepository } from '../../domain/repository/health.repository.js';

@Injectable()
export class StaticHealthRepository implements HealthRepository {
  check(): string {
    return 'ok';
  }
}