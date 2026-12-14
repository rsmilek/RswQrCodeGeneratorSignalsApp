import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Store } from '@ngrx/store';

import { AppState } from '../../state/app.state';
import { darkModeSelector } from '../../state/app.selectors';
import { AppPageActions } from '../../state/app.actions';

@Component({
    selector: 'app-dark-mode',
    templateUrl: './dark-mode.component.html',
    styleUrl: './dark-mode.component.scss',
    imports: [MatButtonModule, MatIconModule],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class DarkModeComponent {

  private readonly store = inject<Store<AppState>>(Store);

  public isDarkMode = this.store.selectSignal(darkModeSelector);

  public onClick() {
    this.store.dispatch(AppPageActions.toggleDarkMode());
  }

}
