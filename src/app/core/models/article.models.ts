import { Commune, Neighborhood } from './location.models';

export interface ArticleImage {
  id?: number;
  url: string;
  isPrimary?: boolean;
}

export interface ArticlePrice {
  id?: number;
  articleId: number;
  amount: number;
  createdAt: string;
}

export interface ArticleFeature {
  id?: number;
  articleId: number;
  featureId: number;
}

export interface Article {
  id: number;
  title: string;
  description?: string;
  type?: 'sale' | 'rent' | 'both';
  status?: string;
  price?: number;
  surface?: number;
  rooms?: number;
  city?: string;
  commune?: Commune;
  neighborhood?: Neighborhood;
  address?: string;
  images?: ArticleImage[];
  createdAt?: string;
  updatedAt?: string;
}

export interface ArticleFilters {
  q?: string;
  categoryId?: number;
  type?: string;
  status?: string;
  city?: string;
  arrondissementId?: number;
  priceMin?: number;
  priceMax?: number;
  surfaceMin?: number;
  surfaceMax?: number;
  page?: number;
  limit?: number;
}

export interface CreateArticleDto {
  title: string;
  description?: string;
  categoryId?: number;
  type?: 'sale' | 'rent' | 'both';
  price?: number;
  surface?: number;
  rooms?: number;
  address?: string;
  communeId?: number;
  neighborhoodId?: number;
  status?: string;
}
