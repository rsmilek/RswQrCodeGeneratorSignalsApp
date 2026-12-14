import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { AppStore } from '../../state/app.store';

@Component({
    selector: 'app-dark-mode',
    templateUrl: './dark-mode.component.html',
    styleUrl: './dark-mode.component.scss',
    imports: [MatButtonModule, MatIconModule],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class DarkModeComponent {

  private readonly store = inject(AppStore);

  public readonly isDarkMode = this.store.isDarkMode;

  public onClick() {
    this.store.toggleDarkMode();
  }

}
