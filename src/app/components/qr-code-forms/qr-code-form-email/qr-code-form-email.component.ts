import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { AppStore } from '../../../state/app.store';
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
  private readonly store = inject(AppStore);

  public qrCodeEmailForm = this.formBuilder.group({
    email: ['', Validators.email],
    subject: ['', Validators.required],
    message: ['', null]
  });

  public readonly generatingQrCodeBlob = this.store.generatingQrCodeBlob;

  public submitQrCodeRequest() {
    this.store.generateEmailQrCode(this.qrCodeEmailForm.value as EmailDTO);
  }

}
