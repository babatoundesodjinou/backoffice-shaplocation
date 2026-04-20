export interface Subscription {
  id: number;
  planName: string;
  amount: number;
  status?: string;
  startsAt?: string;
  endsAt?: string;
  companyId?: number;
  userId?: number;
}
