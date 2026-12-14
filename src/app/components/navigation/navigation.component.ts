import { ChangeDetectionStrategy, Component, inject, input, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Data, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { map, shareReplay } from 'rxjs/operators';

import { appRoutesQrCode } from '../../app.routes';
import { DarkModeComponent } from '../dark-mode/dark-mode.component';

@Component({
    selector: 'app-navigation',
    templateUrl: './navigation.component.html',
    styleUrls: ['./navigation.component.scss'],
    imports: [
      MatButtonModule,
      MatIconModule,
      MatListModule,
      MatSidenavModule,
      MatToolbarModule,
      RouterLink,
      RouterLinkActive,
      RouterOutlet,
      DarkModeComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class NavigationComponent {
  public readonly title = input.required<string>();

  private readonly drawer = viewChild.required<MatSidenav>('drawer'); // Gets navigation drawer component

  private readonly breakpointObserver = inject(BreakpointObserver);

  /** True if page width is for 'small devices' and side navigation is in 'side' mode; undefined until first emission */
  public readonly isHandset = toSignal(
    this.breakpointObserver.observe(Breakpoints.Handset)
      .pipe(
        map(result => result.matches),
        shareReplay()
      )
  );
  public readonly navigationItems = appRoutesQrCode.map(x => ({ routerLink: `/${x.path}`, linkName: (x.data as Data)['tag'] }));

  public onMenuItemRouterLinkClick() {
    this.drawerClose();
  }

  private drawerClose() {
    if (this.isHandset()) {
      this.drawer().close();
    }
  }
}
