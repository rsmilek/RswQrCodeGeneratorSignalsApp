import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Store } from '@ngrx/store';

import { AppState } from '../../../state/app.state';
import { ApiActions } from '../../../state/app.actions';
import { generatingQrCodeBlobSelector } from '../../../state/app.selectors';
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
  private readonly store = inject<Store<AppState>>(Store);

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

  public generatingQrCodeBlob = this.store.selectSignal(generatingQrCodeBlobSelector);

  public submitQrCodeRequest() {
    this.store.dispatch(ApiActions.generateCZPaymentQRCodeBlob({ czPaymentDTO: this.qrCodeCzPaymentForm.value as CzPaymentDTO }));
  }

}
