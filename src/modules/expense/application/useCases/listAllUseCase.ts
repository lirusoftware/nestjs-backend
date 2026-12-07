import { Inject, Injectable } from "@nestjs/common";
import { EXPENSE_REPOSITORY, type ExpenseRepository } from "../../domain/repository/expense.repository.js";
import { ResponseDto } from "../dtos/responseDto.js";
import { Role } from "../../../../shared/auth/role.enum.js";
import type { CurrentUser } from "../../../../shared/auth/current-user.js";

@Injectable()
export class ListAllUseCase {

  constructor(
    @Inject(EXPENSE_REPOSITORY)
    private readonly expenseRepository: ExpenseRepository
  ) {}

  async execute(user: CurrentUser): Promise<ResponseDto[]> {
    // Admin ve los gastos de todos; el empleado, solo los suyos.
    const expenses = await (user.roles.includes(Role.ADMIN)
      ? this.expenseRepository.listAll()
      : this.expenseRepository.listByUser(user.oid));

    return expenses.map(expense => {
      const response = new ResponseDto();
      response.id = expense.id;
      response.user_oid = expense.user_oid;
      response.category = expense.category;
      response.amount = expense.amount;
      response.description = expense.description;
      response.status = expense.status;

      return response
    })

  }
}