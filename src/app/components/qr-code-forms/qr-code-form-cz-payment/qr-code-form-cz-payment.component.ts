import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { AppStore } from '../../../state/app.store';
import { CzPaymentDTO } from '../../../shared/contracts/DTOs/CzPaymentDTO';
import { ProgressButtonComponent } from '../../progress-button/progress-button.component';

@Component({
    selector: 'app-qr-code-form-cz-payment',
    templateUrl: './qr-code-form-cz-payment.component.html',
    styleUrls: ['./qr-code-form-cz-payment.component.scss'],
    imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, ProgressButtonComponent],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class QrCodeFormCzPaymentComponent {

  private readonly formBuilder = inject(FormBuilder);
  private readonly store = inject(AppStore);

  public qrCodeCzPaymentForm = this.formBuilder.group({
    prefix: ['', null],
    account: ['', Validators.minLength(10)],
    bank: ['', Validators.minLength(4)],
    amount: ['0.00', Validators.required],
    variableSymbol: ['', null],
    specificSymbol: ['', null],
    constantSymbol: ['', null],
    message: ['', null]
  });

  public readonly generatingQrCodeBlob = this.store.generatingQrCodeBlob;

  public submitQrCodeRequest() {
    this.store.generateCzPaymentQrCode(this.qrCodeCzPaymentForm.value as CzPaymentDTO);
  }

}
