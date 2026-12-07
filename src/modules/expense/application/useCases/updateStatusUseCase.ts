import { BadRequestException, ConflictException, Inject } from "@nestjs/common";
import { EXPENSE_REPOSITORY, type ExpenseRepository } from "../../domain/repository/expense.repository.js";
import { ExpenseModel, Status } from "../../domain/model/expense.model.js";

export class UpdateStatusUseCase {

  constructor(
    @Inject(EXPENSE_REPOSITORY)
    private readonly expenseRepository: ExpenseRepository
  ){}

  async execute(id: number, status: Status): Promise<ExpenseModel> {
    if (status !== 'APPROVED' && status !== 'REJECTED')
      throw new BadRequestException('El estado debe ser APPROVED o REJECTED');

    const updated = await this.expenseRepository.updateStatus(id, status);

    if (!updated) 
      throw new ConflictException('El gasto no existe o ya no está pendiente');
    
    return updated;
  }
}