import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Store } from '@ngrx/store';

import { AppState } from '../../../state/app.state';
import { ApiActions } from '../../../state/app.actions';
import { generatingQrCodeBlobSelector } from '../../../state/app.selectors';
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
  private readonly store = inject<Store<AppState>>(Store);

  public qrCodeUrlForm = this.formBuilder.group({
    url: ['', [Validators.required, createUrlValidator()]]
  });

  public generatingQrCodeBlob = this.store.selectSignal(generatingQrCodeBlobSelector);

  public submitQrCodeRequest() {
    this.store.dispatch(ApiActions.generateUrlQRCodeBlob({ urlDTO: this.qrCodeUrlForm.value as UrlDTO }));
  }

}
