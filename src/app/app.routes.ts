import { Route, Routes } from '@angular/router';

import { QrCodeFormUrlComponent } from './components/qr-code-forms/qr-code-form-url/qr-code-form-url.component';
import { QrCodeFormEmailComponent } from './components/qr-code-forms/qr-code-form-email/qr-code-form-email.component';
import { QrCodeFormCzPaymentComponent } from './components/qr-code-forms/qr-code-form-cz-payment/qr-code-form-cz-payment.component';

const loadQrCodeMain = () =>
  import('./components/qr-code-main/qr-code-main.component').then(m => m.QrCodeMainComponent);

export const appRoutes: Routes = [
  { 
    path: '', 
    redirectTo: '/url', 
    pathMatch: 'full' 
  },
  // QR code form components - begin
  { 
    path: 'url', 
    loadComponent: loadQrCodeMain,
    data: { 
      tag: 'Url', 
      qrCodeFormComponent: QrCodeFormUrlComponent 
    }
  },
  { 
    path: 'email', 
    loadComponent: loadQrCodeMain,
    data: { 
      tag: 'Email', 
      qrCodeFormComponent: QrCodeFormEmailComponent 
    }
  },
  { 
    path: 'czpaymentorder', 
    loadComponent: loadQrCodeMain,
    data: { 
      tag: 'CZ Payment Order', 
      qrCodeFormComponent: QrCodeFormCzPaymentComponent 
    }
  },
  // QR code form components - end
  { 
    path: '**', 
    loadComponent: () => 
      import('./components/page-not-found/page-not-found.component').then(m => m.PageNotFoundComponent)
  },
];

/** 
 * QR code App routes only -> a {@link(appRoutes)} subset
 * Determines router data (path, tag) to be further used in {@link(NavigationComponent)}
 * */
export const appRoutesQrCode: Route[] = appRoutes.filter(route => route.data !== undefined);

/**
 * Determines if given route URL is {@link(appRoutesQrCode)} URL
 * @param routeUrl route URL to check 
 * @returns True on success otherwise False
 */
export function isRouteQrCodeUrl(routeUrl: string): boolean {
  for (const route of appRoutesQrCode) {
    if (route.path && routeUrl.includes(route.path)) {
      return true;
    }
  }
  return false;
}
