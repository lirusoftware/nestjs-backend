export class ResponseDto {
  id: number;
  user_oid: string;
  category: string;
  amount: number;
  description: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}