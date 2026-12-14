import { computed, ElementRef, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';
import { concatMap, Observable, pipe, tap } from 'rxjs';

import { AppState } from './app.state';
import { DarkModeService } from '../services/dark-mode.service';
import { ImageService } from '../services/image.service';
import { QrCodeGeneratorApiService } from '../services/qr-code-generator-api.service';
import { UrlDTO } from '../shared/contracts/DTOs/UrlDTO';
import { EmailDTO } from '../shared/contracts/DTOs/EmailDTO';
import { CzPaymentDTO } from '../shared/contracts/DTOs/CzPaymentDTO';

/** Placeholder image shown until a QR code is generated */
const qrCodeExampleData = 'assets/qr-code-example.png';

const createEmptyBlob = () => new Blob([], { type: 'text/plain' });

/** Input of {@link AppStore.downloadQrCodeBlob} */
export interface DownloadQrCodeRequest {
  blob: Blob;
  fileName: string;
  element: ElementRef;
  /** Simulated download progress period in [ms] */
  period: number;
}

/** Application state; replaces the former NgRx `app` feature (actions, reducer, selectors, effects) */
export const AppStore = signalStore(
  { providedIn: 'root' },

  withState<AppState>(() => ({
    isDarkMode: inject(DarkModeService).isDarkMode,
    generatingQrCodeBlob: false,
    generatingQrCodeError: '',
    qrCodeBlob: createEmptyBlob(),
    qrCodeBlobEnabled: false,
    qrCodeData: qrCodeExampleData,
    downloadingQrCodeBlob: false
  })),

  withComputed(({ generatingQrCodeError }) => ({
    /** True if QR code generation by API failed */
    hasGeneratingQrCodeError: computed(() => generatingQrCodeError() !== '')
  })),

  withMethods((
    store,
    darkModeService = inject(DarkModeService),
    apiService = inject(QrCodeGeneratorApiService),
    imageService = inject(ImageService)
  ) => {
    const setDarkMode = (isDarkMode: boolean): void => {
      darkModeService.isDarkMode = isDarkMode;
      patchState(store, { isDarkMode });
    };

    const failQrCodeGeneration = (generatingQrCodeError: string): void => {
      patchState(store, {
        generatingQrCodeBlob: false,
        generatingQrCodeError,
        qrCodeBlobEnabled: false
      });
    };

    const generateQrCode = <T>(request: (dto: T) => Observable<Blob>) =>
      rxMethod<T>(pipe(
        tap(() => patchState(store, { generatingQrCodeBlob: true, generatingQrCodeError: '' })),
        concatMap(dto => request(dto).pipe(
          tapResponse({
            next: (qrCodeBlob: Blob) => patchState(store, {
              generatingQrCodeBlob: false,
              qrCodeBlob,
              qrCodeBlobEnabled: true
            }),
            error: (error: string) => failQrCodeGeneration(error)
          }),
          concatMap(qrCodeBlob => imageService.blobToData(qrCodeBlob).pipe(
            tapResponse({
              next: (qrCodeData: string) => patchState(store, { qrCodeData }),
              error: (error: Error) => failQrCodeGeneration(error.message)
            })
          ))
        ))
      ));

    return {
      setDarkMode,

      toggleDarkMode: (): void => setDarkMode(!store.isDarkMode()),

      /** Resets QR code related state; to be called when a QR code form page is entered */
      resetQrCode: (): void => patchState(store, {
        generatingQrCodeBlob: false,
        generatingQrCodeError: '',
        qrCodeBlob: createEmptyBlob(),
        qrCodeBlobEnabled: false,
        qrCodeData: qrCodeExampleData,
        downloadingQrCodeBlob: false
      }),

      generateUrlQrCode: generateQrCode((dto: UrlDTO) => apiService.postQrCodeUrl(dto)),
      generateEmailQrCode: generateQrCode((dto: EmailDTO) => apiService.postQrCodeEmail(dto)),
      generateCzPaymentQrCode: generateQrCode((dto: CzPaymentDTO) => apiService.postQrCodeCzPayment(dto)),

      downloadQrCodeBlob: rxMethod<DownloadQrCodeRequest>(pipe(
        tap(() => patchState(store, { downloadingQrCodeBlob: true })),
        // Creates QR code download link and triggers a click event
        tap(({ blob, fileName, element }) => void imageService.downloadBlobFromLink(blob, fileName, element)),
        // Simulation of QR code downloading progress
        concatMap(({ period }) => imageService.delay(period)),
        tap(() => patchState(store, { downloadingQrCodeBlob: false }))
      ))
    };
  })
);
