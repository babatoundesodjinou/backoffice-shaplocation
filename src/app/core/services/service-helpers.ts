import { HttpParams } from '@angular/common/http';

import { PaginatedResponse } from '../models/shared.models';

export const buildParams = (filters?: object): HttpParams => {
  let params = new HttpParams();

  Object.entries(filters ?? {}).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      params = params.set(key, String(value));
    }
  });

  return params;
};

export const emptyPage = <T>(): PaginatedResponse<T> => ({
  data: [],
  total: 0,
  page: 1,
  limit: 10,
  lastPage: 1
});
