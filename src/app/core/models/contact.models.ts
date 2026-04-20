export interface Contact {
  id: number;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message?: string;
  status?: 'new' | 'read' | 'processed';
  createdAt?: string;
}
