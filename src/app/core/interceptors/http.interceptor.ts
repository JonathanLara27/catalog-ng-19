import type { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment';
export const httpInterceptor: HttpInterceptorFn = (req, next) => {
  const endpoint = req.url;
  const url = environment.apiUrl + endpoint;
  return next(req.clone({url}));
};
