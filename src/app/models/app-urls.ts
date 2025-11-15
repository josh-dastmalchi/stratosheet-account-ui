import { InjectionToken } from '@angular/core';

export const APP_URLS = new InjectionToken('APP_URLS');

export interface AppUrls {
  publicUrl: string;
}
