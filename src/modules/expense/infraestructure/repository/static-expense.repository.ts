import { ExpenseModel, Status } from "../../domain/model/expense.model.js";
import { ExpenseRepository } from "../../domain/repository/expense.repository.js";

export class StaticExpenseRepository implements ExpenseRepository {

  DATA: ExpenseModel[] = [
    {
      id: 1,
      user_oid: '00000000-0000-0000-0000-000000000001',
      category: 'Transporte',
      amount: 25.0,
      description: 'Taxi al cliente',
      status: 'PENDING',
      created_at: new Date('2026-11-28T09:30:00Z'),
    },
    {
      id: 2,
      user_oid: '00000000-0000-0000-0000-000000000001',
      category: 'Comida',
      amount: 80.5,
      description: 'Almuerzo de equipo',
      status: 'APPROVED',
      created_at: new Date('2026-11-29T13:15:00Z'),
    },
    {
      id: 3,
      user_oid: '00000000-0000-0000-0000-000000000002',
      category: 'Oficina',
      amount: 15.9,
      description: 'Papel para impresora',
      status: 'REJECTED',
      created_at: new Date('2026-11-30T16:45:00Z'),
    },
  ];

  async create(expense: ExpenseModel): Promise<ExpenseModel> {
    expense.id = Math.max(0, ...this.DATA.map((item) => item.id)) + 1;
    this.DATA.push(expense);

    return expense;
  }

  async listAll() {
    return this.DATA;
  }

  async listByUser(userOid: string): Promise<ExpenseModel[]> {
    return this.DATA.filter((expense) => expense.user_oid === userOid);
  }

  async updateStatus(id: number, status: Status): Promise<ExpenseModel>  {
    return this.DATA.filter((expense) => expense.id === id)[0];
  }
}