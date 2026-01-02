import { HttpInterceptorFn } from '@angular/common/http';
import { addToken } from './HttpContextToken';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const platform = inject(PLATFORM_ID);

  if (isPlatformBrowser(platform)) {
    if (req.context.get(addToken)) {
      const token = localStorage.getItem('userToken');
      if (token) {
        req = req.clone({ setHeaders: { token: `3b8ny__${token}`} });
      }
    }
  }
  return next(req);
};
