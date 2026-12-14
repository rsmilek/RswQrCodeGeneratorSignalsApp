import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NavigationComponent } from './components/navigation/navigation.component';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    imports: [NavigationComponent],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {  
  
  public readonly title = 'QR Code Generator';

}
