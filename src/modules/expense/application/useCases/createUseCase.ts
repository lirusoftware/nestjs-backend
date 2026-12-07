import { Inject, Injectable } from '@nestjs/common';
import { ExpenseModel } from '../../domain/model/expense.model.js';
import { EXPENSE_REPOSITORY, type ExpenseRepository } from '../../domain/repository/expense.repository.js';
import { CreateDto } from '../dtos/createDto.js';
import { ResponseDto } from '../dtos/responseDto.js';
import type { CurrentUser } from '../../../../shared/auth/current-user.js';

// const TEMP_USER_OID = '00000000-0000-0000-0000-000000000001';

@Injectable()
export class CreateUseCase {

  constructor(
    @Inject(EXPENSE_REPOSITORY)
    private readonly expenseRepository: ExpenseRepository
  ) {}

  async execute(request: CreateDto, user: CurrentUser): Promise<ResponseDto> {
    const expense = new ExpenseModel();
    expense.user_oid = user.oid;  
    expense.category = request.category;
    expense.amount = request.amount;
    expense.description = request.description;
    expense.status = 'PENDING';
    expense.created_at = new Date();

    const create = await this.expenseRepository.create(expense);

    const response = new ResponseDto();
    response.id = create.id;
    response.user_oid = create.user_oid;
    response.category = create.category;
    response.amount = create.amount;
    response.description = create.description;
    response.status = create.status;

    return response;
  }
}