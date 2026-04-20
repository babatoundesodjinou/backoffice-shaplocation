export interface Payment {
  id: number;
  amount: number;
  method?: string;
  status?: string;
  articleId?: number;
  subscriptionId?: number;
  createdAt?: string;
}
