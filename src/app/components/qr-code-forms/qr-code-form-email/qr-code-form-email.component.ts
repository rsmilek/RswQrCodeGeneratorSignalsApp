import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Store } from '@ngrx/store';

import { AppState } from '../../../state/app.state';
import { ApiActions } from '../../../state/app.actions';
import { generatingQrCodeBlobSelector } from '../../../state/app.selectors';
import { EmailDTO } from '../../../shared/contracts/DTOs/EmailDTO';
import { ProgressButtonComponent } from '../../progress-button/progress-button.component';

@Component({
    selector: 'app-qr-code-form-email',
    templateUrl: './qr-code-form-email.component.html',
    styleUrls: ['./qr-code-form-email.component.scss'],
    imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, ProgressButtonComponent],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class QrCodeFormEmailComponent {

  private readonly formBuilder = inject(FormBuilder);
  private readonly store = inject<Store<AppState>>(Store);

  public qrCodeEmailForm = this.formBuilder.group({
    email: ['', Validators.email],
    subject: ['', Validators.required],
    message: ['', null]
  });

  public generatingQrCodeBlob = this.store.selectSignal(generatingQrCodeBlobSelector);

  public submitQrCodeRequest() {
    this.store.dispatch(ApiActions.generateEmailQRCodeBlob({ emailDTO: this.qrCodeEmailForm.value as EmailDTO }));
  }

}
