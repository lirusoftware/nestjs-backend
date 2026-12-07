export type Status = 'PENDING' | 'APPROVED' | 'REJECTED';

export class ExpenseModel {
  id: number;
  user_oid: string;
  category: string;
  amount: number;
  description: string;
  status: Status;
  created_at: Date;
}