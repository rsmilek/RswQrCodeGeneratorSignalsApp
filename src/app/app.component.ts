import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { DarkModeService } from './services/dark-mode.service';
import { AppPageActions } from './state/app.actions';
import { AppState } from './state/app.state';
import { NavigationComponent } from './components/navigation/navigation.component';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    imports: [NavigationComponent],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent implements OnInit{  
  
  private readonly store = inject<Store<AppState>>(Store);
  private readonly darkModeService = inject(DarkModeService);

  public readonly title = 'QR Code Generator';

  public ngOnInit() {
    // ngRx store initialization -> state can be changed by actions only!
    this.store.dispatch(AppPageActions.appInit({ isDarkMode: this.darkModeService.isDarkMode }));
  }

}
