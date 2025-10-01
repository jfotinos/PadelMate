import { Controller, Get } from '@nestjs/common';
import { HealthService } from './health.service';

@Controller('health')
export class HealthController {
  constructor(private readonly svc: HealthService) {}

  @Get()
  ping() {
    return { ok: true, at: new Date().toISOString() };
  }

  @Get('db')
  db() {
    return this.svc.db();
  }
}
