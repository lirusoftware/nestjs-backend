import { Inject, Injectable } from "@nestjs/common";
import { type Knex } from "knex";
import { KNEX } from "../../../../shared/database/database.module.js";
import { ExpenseModel, Status } from "../../domain/model/expense.model.js";
import { ExpenseRepository } from "../../domain/repository/expense.repository.js";

const TABLE = 'expenses';

@Injectable()
export class KnexExpenseRepository implements ExpenseRepository {
  constructor(@Inject(KNEX) private readonly db: Knex) {}

  async listAll() {
    return this.db(TABLE).select('*').orderBy('id');
  }

  async listByUser(userOid: string) {
    return this.db(TABLE).where({ user_oid: userOid }).orderBy('id');
  }

  async create(expense: ExpenseModel): Promise<ExpenseModel> {
    // El id lo genera SQL Server (IDENTITY), por eso no se envía.
    const { id: _id, ...data } = expense;
    const [created] = await this.db<ExpenseModel>(TABLE).insert(data).returning('*');
    return created;
  }

  async updateStatus(id: number, status: Status): Promise<ExpenseModel>  {
    const [update] = await this.db<ExpenseModel>(TABLE)
      .where({ id, status: 'PENDING' })
      .update({ status })
      .returning('*')

    return update
  } 
}