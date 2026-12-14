import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { AppStore } from '../../../state/app.store';
import { createUrlValidator } from '../../../shared/formValidators';
import { UrlDTO } from '../../../shared/contracts/DTOs/UrlDTO';
import { ProgressButtonComponent } from '../../progress-button/progress-button.component';

@Component({
    selector: 'app-qr-code-form-url',
    templateUrl: './qr-code-form-url.component.html',
    styleUrls: ['./qr-code-form-url.component.scss'],
    imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, ProgressButtonComponent],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class QrCodeFormUrlComponent {

  private readonly formBuilder = inject(FormBuilder);
  private readonly store = inject(AppStore);

  public qrCodeUrlForm = this.formBuilder.group({
    url: ['', [Validators.required, createUrlValidator()]]
  });

  public readonly generatingQrCodeBlob = this.store.generatingQrCodeBlob;

  public submitQrCodeRequest() {
    this.store.generateUrlQrCode(this.qrCodeUrlForm.value as UrlDTO);
  }

}
