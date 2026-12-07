import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { ROLES } from "../decorators/roles.decorator.js";
import { CurrentUser } from "../../../../shared/auth/current-user.js";
import { Role } from "../../../../shared/auth/role.enum.js";

@Injectable()
export class RolesGuard implements CanActivate {

  constructor(
    private readonly reflector: Reflector
  ){}

  canActivate(context: ExecutionContext): boolean{

    const roles = this.reflector.getAllAndOverride<Role[]>(ROLES, [
      context.getHandler(),
      context.getClass()
    ]);

    if(!roles) return true;

    const request = context.switchToHttp().getRequest<{ user?: CurrentUser }>();
    
    if(!roles.some(role => request.user?.roles.includes(role)))
      throw new ForbiddenException('Tu rol no permite esta acción'); // 403

    return true;
  }
  
}