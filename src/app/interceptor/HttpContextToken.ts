import { HttpContextToken } from '@angular/common/http';

export const addToken = new HttpContextToken<boolean>(() => false);
