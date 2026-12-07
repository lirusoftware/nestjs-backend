import { Controller, Get, Req, UseGuards } from '@nestjs/common';
// import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import type { CurrentUser } from '../../../shared/auth/current-user.js';

@Controller('me')
export class AuthController {
  @Get()
  // @UseGuards(JwtAuthGuard)
  me(@Req() request: { user: CurrentUser }) {
    return request.user;
  }
}