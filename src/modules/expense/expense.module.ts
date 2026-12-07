import { Module } from "@nestjs/common";
import { ExpensesController } from "./presentation/expenses.controller.js";
import { CreateUseCase } from "./application/useCases/createUseCase.js";
import { ListAllUseCase } from "./application/useCases/listAllUseCase.js";
import { EXPENSE_REPOSITORY } from "./domain/repository/expense.repository.js";
// import { StaticExpenseRepository } from "./infraestructure/repository/static-expense.repository.js";
import { KnexExpenseRepository } from "./infraestructure/repository/knex-expense.repository.js";
import { UpdateStatusUseCase } from "./application/useCases/updateStatusUseCase.js";
import { ExportExpensesUseCase } from "./application/useCases/exportExpensesUseCase.js";

@Module({
  controllers: [ExpensesController],
  providers: [
    CreateUseCase,
    ListAllUseCase,
    UpdateStatusUseCase,
    ExportExpensesUseCase,
    { provide: EXPENSE_REPOSITORY, useClass: KnexExpenseRepository }
  ],
  exports: [ExportExpensesUseCase]
})
export class ExpenseModule {}