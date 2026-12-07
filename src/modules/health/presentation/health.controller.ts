import { Controller, Get } from "@nestjs/common";
import { HealthUseCase } from '../application/useCases/healthUseCase.service.js';
import { Public } from "../../auth/presentation/decorators/public.decorator.js";

@Public()
@Controller('/health')
export class HealthController {

  constructor(private readonly healthUseCase: HealthUseCase) {}

  @Get()
  public healtCheck(): { status: string } {
    return { status: this.healthUseCase.execute() };
  }
}