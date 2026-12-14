import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
    selector: 'app-progress-button',
    templateUrl: './progress-button.component.html',
    styleUrl: './progress-button.component.scss',
    imports: [MatButtonModule, MatIconModule, MatProgressSpinnerModule],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProgressButtonComponent {
  public readonly caption = input<string>('ProgressButton');
  public readonly icon = input<string>('');
  public readonly disabled = input<boolean>(false);
  public readonly progress = input<boolean | null>(false);
  public readonly onClickEvent = output<void>();

  public onClick() {
    this.onClickEvent.emit();
  }
}
