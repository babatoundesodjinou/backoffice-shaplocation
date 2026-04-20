import { Article } from './article.models';

export interface CompanyFeature {
  id?: number;
  companyId: number;
  featureId: number;
}

export interface Company {
  id: number;
  name: string;
  email?: string;
  phone?: string;
  status?: string;
  logoUrl?: string | null;
  articles?: Article[];
  createdAt?: string;
}

export interface CreateCompanyDto {
  name: string;
  email?: string;
  phone?: string;
  status?: string;
}
