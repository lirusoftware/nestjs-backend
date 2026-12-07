import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Req } from "@nestjs/common";
import { CreateUseCase } from "../application/useCases/createUseCase.js";
import { ListAllUseCase } from '../application/useCases/listAllUseCase.js';
import { CreateDto } from "../application/dtos/createDto.js";
import type { CurrentUser as AuthUser} from "../../../shared/auth/current-user.js";
import { CurrentUser } from "../../auth/presentation/decorators/current-user.decorator.js";
import { Roles } from "../../auth/presentation/decorators/roles.decorator.js";
import { Role } from "../../../shared/auth/role.enum.js";
import { UpdateStatusUseCase } from "../application/useCases/updateStatusUseCase.js";
import { Status } from "../domain/model/expense.model.js";

@Roles(Role.ADMIN, Role.EMPLOYEE)
@Controller("/expenses")
export class ExpensesController {

  constructor(
    private readonly createUseCase: CreateUseCase,
    private readonly listAllUseCase: ListAllUseCase,
    private readonly updateStatusUseCase: UpdateStatusUseCase
  ){}

  @Get()
  listAll(@CurrentUser() user: AuthUser) {
    return this.listAllUseCase.execute(user);
  }

  // listAll(@Req() request: { user: AuthUser }) {
  //   const user = request.user;
  //   return this.listAllUseCase.execute(user);
  // }

  @Post()
  create(@Body() request: CreateDto, @CurrentUser() user: AuthUser) {
    return this.createUseCase.execute(request, user);
  }

  @Roles(Role.ADMIN)
  @Patch(":id/status")
  updateStatus(
    @Param('id', ParseIntPipe) id: number,  
    @Body() request: { status: Status }
  ) {
    console.log("------------------------------STATUS------------------------------")
    console.log(request.status)
    return this.updateStatusUseCase.execute(id, request.status);
  }
}