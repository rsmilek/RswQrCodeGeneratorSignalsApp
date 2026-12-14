import { ChangeDetectionStrategy, Component, computed, ElementRef, effect, inject, input, Type, viewChild } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';

import { NotificationService } from '../../services/notification.service';
import { AppStore } from '../../state/app.store';
import { ProgressButtonComponent } from '../progress-button/progress-button.component';

@Component({
    selector: 'app-qr-code-main',
    templateUrl: './qr-code-main.component.html',
    styleUrls: ['./qr-code-main.component.scss'],
    imports: [NgComponentOutlet, MatCardModule, MatDividerModule, ProgressButtonComponent],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class QrCodeMainComponent {
  
  private readonly store = inject(AppStore);
  private readonly notificationService = inject(NotificationService);

  private readonly imageDownloadLink = viewChild.required<ElementRef>('imageDownloadLink');

  /** Route data `tag` (bound by router component input binding) */
  public readonly tag = input.required<string>();
  /** Route data `qrCodeFormComponent` (bound by router component input binding) */
  public readonly qrCodeFormComponent = input.required<Type<unknown>>();

  public readonly qrCodeTitle = computed(() => `${this.tag()} - QR code`);

  public readonly qrCodeBlobEnabled = this.store.qrCodeBlobEnabled;
  public readonly qrCodeData = this.store.qrCodeData;
  public readonly downloadingQrCode = this.store.downloadingQrCodeBlob;

  constructor() { 
    // Entering a QR code page starts with a clean QR code state
    this.store.resetQrCode();

    effect(() => {
      if (this.store.hasGeneratingQrCodeError()) {
        this.notificationService.openErrorNotification('API call failed!');
      }
    });  
  }

  public onBtnDownloadQrCodeImage(): void {
    this.store.downloadQrCodeBlob({
      blob: this.store.qrCodeBlob(),
      fileName: `QrCode${this.tag()}.png`,
      element: this.imageDownloadLink(),
      period: 1500
    });
  }

}