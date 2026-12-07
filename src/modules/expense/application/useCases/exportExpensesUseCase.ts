import { Inject, Injectable } from '@nestjs/common';
import { EXPENSE_REPOSITORY, type ExpenseRepository } from '../../domain/repository/expense.repository.js';

@Injectable()
export class ExportExpensesUseCase {
  constructor(
    @Inject(EXPENSE_REPOSITORY) 
    private readonly expenseRepository: ExpenseRepository
  ) {}

  execute() {
    return this.expenseRepository.listAll();
  }
}