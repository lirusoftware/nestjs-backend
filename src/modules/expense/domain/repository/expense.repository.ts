import type { ExpenseModel, Status } from "../model/expense.model.js";

export const EXPENSE_REPOSITORY = Symbol('EXPENSE_REPOSITORY');

export interface ExpenseRepository {
  listAll: () => Promise<ExpenseModel[]>;
  listByUser: (userOid: string) => Promise<ExpenseModel[]>;
  create: (expense: ExpenseModel) => Promise<ExpenseModel>;
  updateStatus: (id: number, status: Status) => Promise<ExpenseModel>
}