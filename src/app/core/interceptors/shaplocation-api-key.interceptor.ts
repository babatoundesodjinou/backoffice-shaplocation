import { HttpInterceptorFn } from '@angular/common/http';

import {
  SHAPLOCATION_API_HEADER,
  SHAPLOCATION_API_KEY
} from '../config/shaplocation-api.constants';

export const shaplocationApiKeyInterceptor: HttpInterceptorFn = (req, next) => {
  const headers = req.headers.set(SHAPLOCATION_API_HEADER, SHAPLOCATION_API_KEY);
  return next(req.clone({ headers }));
};
