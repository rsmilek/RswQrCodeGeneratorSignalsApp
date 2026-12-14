import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Location } from '@angular/common'
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-page-not-found',
    templateUrl: './page-not-found.component.html',
    styleUrls: ['./page-not-found.component.scss'],
    imports: [MatButtonModule, MatCardModule, MatIconModule],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class PageNotFoundComponent {

  private readonly location = inject(Location);

  public goBack(){
    this.location.back();
  }
}
